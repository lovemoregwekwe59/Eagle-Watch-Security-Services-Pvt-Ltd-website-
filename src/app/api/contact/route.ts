import { NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(4),
  company: z.string().optional(),
  message: z.string().min(10),
});

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Please provide valid contact details.' }, { status: 400 });
    }

    const { name, email, phone, company, message } = parsed.data;

    if (resend) {
      await resend.emails.send({
        from: process.env.RESEND_FROM || 'Eagle Watch Security <onboarding@resend.dev>',
        to: [process.env.CONTACT_EMAIL || 'info@eaglewatchsecurity.co.zw'],
        subject: `New enquiry from ${name}`,
        html: `
          <h2>New contact enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Company:</strong> ${company || 'N/A'}</p>
          <p><strong>Message:</strong> ${message}</p>
        `,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to send message right now.' }, { status: 500 });
  }
}
