import { NextRequest } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  company: z.string().optional(),
  message: z.string().min(10)
});

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const DEFAULT_WHATSAPP_RECIPIENTS = ['+50940888291', '+50948723578'];

function normalizeWhatsappNumber(value: string): string {
  const digits = value.replace(/\D/g, '');

  if (!digits) {
    return '';
  }

  if (digits.startsWith('509')) {
    return `+${digits}`;
  }

  if (digits.length === 8) {
    return `+509${digits}`;
  }

  return `+${digits}`;
}

function getWhatsappRecipients(): string[] {
  const configuredRecipients = process.env.WHATSAPP_RECIPIENTS ?? process.env.NEXT_PUBLIC_WHATSAPP_RECIPIENTS;

  if (!configuredRecipients) {
    return DEFAULT_WHATSAPP_RECIPIENTS;
  }

  return configuredRecipients
    .split(',')
    .map((value) => normalizeWhatsappNumber(value.trim()))
    .filter(Boolean);
}

function buildWhatsappMessage(payload: z.infer<typeof schema>, ip: string): string {
  return [
    'Nouveau message Revoltech',
    '',
    `Nom : ${payload.name}`,
    `Email : ${payload.email}`,
    `Téléphone : ${payload.phone}`,
    `Entreprise : ${payload.company || 'Non renseignée'}`,
    `Message : ${payload.message}`,
    `IP : ${ip}`
  ].join('\n');
}

function buildWhatsappPayload(message: string, recipients: string[]) {
  return {
    recipients,
    message,
    type: 'whatsapp_message'
  };
}

async function sendViaWhatsAppCloudApi(message: string, recipient: string) {
  const apiToken = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!apiToken || !phoneNumberId) {
    return { ok: false, reason: 'missing-env' };
  }

  const response = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiToken}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: recipient.replace('+', ''),
      type: 'text',
      text: {
        body: message
      }
    })
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`WhatsApp API request failed: ${response.status} ${errorBody}`);
  }

  return { ok: true };
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (record && record.resetAt > now) {
    if (record.count >= 5) {
      return Response.json({ message: 'Trop de requêtes, merci de réessayer plus tard.' }, { status: 429 });
    }
    record.count += 1;
  } else {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 60_000 });
  }

  try {
    const body = await request.json();
    const payload = schema.parse(body);
    const whatsappRecipients = getWhatsappRecipients();
    const whatsappMessage = buildWhatsappMessage(payload, ip);
    const whatsappPayload = buildWhatsappPayload(whatsappMessage, whatsappRecipients);

    await new Promise((resolve) => setTimeout(resolve, 700));

    const whatsappApiEnabled = Boolean(process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID);

    if (whatsappApiEnabled) {
      await Promise.allSettled(whatsappRecipients.map((recipient) => sendViaWhatsAppCloudApi(whatsappMessage, recipient)));
    }

    return Response.json({
      message: `Merci ${payload.name}, votre demande a bien été prise en compte. Nous reviendrons vers vous rapidement.`,
      whatsapp: whatsappPayload
    });
  } catch (error) {
    return Response.json({ message: 'Données invalides. Merci de vérifier le formulaire.' }, { status: 400 });
  }
}
