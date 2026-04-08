import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL ?? 'http://localhost:1337';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const payload = {
      data: {
        fullName: body.fullName,
        phone: body.phone,
        email: body.email || null,
        travelDate: body.travelDate || null,
        peopleCount: Number(body.peopleCount || 1),
        message: body.message || (body.tourTitle ? `Tour: ${body.tourTitle}` : ''),
        source: body.source || 'homepage',
        status: 'new'
      }
    };

    const response = await fetch(`${STRAPI_URL}/api/lead-requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}