import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';
const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

type LeadRequestPayload = {
  fullName?: string;
  phone?: string;
  email?: string;
  travelDate?: string;
  peopleCount?: number;
  message?: string;
  tourTitle?: string | null;
  source?: string;
};

function buildTelegramMessage(payload: LeadRequestPayload): string {
  return [
    '🔥 NEW LEAD',
    '',
    `👤 Name: ${payload.fullName ?? '—'}`,
    `📞 Phone: ${payload.phone ?? '—'}`,
    `📧 Email: ${payload.email ?? '—'}`,
    `📅 Date: ${payload.travelDate ?? '—'}`,
    `👥 People: ${payload.peopleCount ?? 1}`,
    `🧭 Tour: ${payload.tourTitle ?? '—'}`,
    `📍 Source: ${payload.source ?? 'homepage'}`,
    '',
    '💬 Message:',
    payload.message && payload.message.trim().length > 0 ? payload.message : '—'
  ].join('\n');
}

async function sendTelegramNotification(payload: LeadRequestPayload): Promise<void> {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    return;
  }

  const response = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: buildTelegramMessage(payload)
    })
  });

  if (!response.ok) {
    throw new Error('Telegram notification failed');
  }
}

async function saveLeadToStrapi(payload: LeadRequestPayload): Promise<void> {
  const response = await fetch(`${STRAPI_URL}/api/lead-requests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      data: {
        fullName: payload.fullName ?? '',
        phone: payload.phone ?? '',
        email: payload.email || null,
        travelDate: payload.travelDate || null,
        peopleCount: Number(payload.peopleCount || 1),
        message:
          payload.message && payload.message.trim().length > 0
            ? payload.message
            : payload.tourTitle
              ? `Tour: ${payload.tourTitle}`
              : '',
        source: payload.source || 'homepage',
        status: 'new'
      }
    })
  });

  if (!response.ok) {
    throw new Error(`Strapi lead create failed: ${response.status}`);
  }
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as LeadRequestPayload;

    if (!payload.fullName || !payload.phone) {
      return NextResponse.json(
        {
          ok: false,
          error: 'fullName and phone are required'
        },
        { status: 400 }
      );
    }

    await saveLeadToStrapi(payload);
    await sendTelegramNotification(payload);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'Internal server error'
      },
      { status: 500 }
    );
  }
}