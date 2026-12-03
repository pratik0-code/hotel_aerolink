import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

/**
 * Node.js API endpoint for Private Dispatch newsletter subscriptions.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string };
    const email = body.email?.trim() ?? '';

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        subscribed: true,
        email,
        message: `Subscribed ${email} to private seasonal dispatches.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Unable to subscribe right now.' },
      { status: 400 }
    );
  }
}
