'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().email('Please enter a valid email.'),
  phone: z.string().min(4, 'Please enter a phone number.'),
  company: z.string().optional(),
  message: z.string().min(10, 'Please share a little more detail.'),
});

type FormValues = z.infer<typeof schema>;

export function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (response.ok) {
      reset();
    }
  };

  return (
    <section id="contact" className="bg-ink px-6 py-24 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="reveal">
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.24em] text-signal">Contact</p>
          <h2 className="font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Let’s discuss your site’s security requirements.
          </h2>
          <p className="mt-5 text-lg leading-8 text-steel-light">
            Share your needs and our team will respond with a tailored security recommendation.
          </p>
          <div className="mt-8 rounded-3xl border border-line/80 bg-charcoal/60 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-signal">Office address</p>
            <p className="mt-3 text-lg leading-8 text-white">1 Selous Avenue, Malvern Court, Harare</p>
            <div className="mt-5 overflow-hidden rounded-2xl border border-line/80">
              <iframe
                title="Eagle Watch Security office map"
                src="https://www.google.com/maps?q=1%20Selous%20Avenue%20Malvern%20Court%20Harare&z=14&output=embed"
                loading="lazy"
                className="h-64 w-full border-0"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a href="https://www.google.com/maps/search/?api=1&query=1+Selous+Avenue+Malvern+Court+Harare" target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-semibold text-signal hover:text-white">
              Open in Google Maps
            </a>
          </div>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={handleSubmit(onSubmit)}
          className="reveal rounded-3xl border border-line/80 bg-charcoal/70 p-8 shadow-soft"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Name</span>
              <input {...register('name')} className="w-full rounded-2xl border border-line bg-ink px-4 py-3 text-white outline-none focus:border-signal" />
              {errors.name ? <span className="mt-2 block text-sm text-red-400">{errors.name.message}</span> : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Email</span>
              <input type="email" {...register('email')} className="w-full rounded-2xl border border-line bg-ink px-4 py-3 text-white outline-none focus:border-signal" />
              {errors.email ? <span className="mt-2 block text-sm text-red-400">{errors.email.message}</span> : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Phone</span>
              <input {...register('phone')} className="w-full rounded-2xl border border-line bg-ink px-4 py-3 text-white outline-none focus:border-signal" />
              {errors.phone ? <span className="mt-2 block text-sm text-red-400">{errors.phone.message}</span> : null}
            </label>
            <label className="block text-sm">
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Company</span>
              <input {...register('company')} className="w-full rounded-2xl border border-line bg-ink px-4 py-3 text-white outline-none focus:border-signal" />
            </label>
          </div>

          <label className="mt-5 block text-sm">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.24em] text-steel-light">Message</span>
            <textarea {...register('message')} rows={5} className="w-full rounded-2xl border border-line bg-ink px-4 py-3 text-white outline-none focus:border-signal" />
            {errors.message ? <span className="mt-2 block text-sm text-red-400">{errors.message.message}</span> : null}
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={isSubmitting} className="rounded-full bg-signal px-6 py-3 font-semibold text-white hover:bg-signal/90 disabled:cursor-not-allowed disabled:opacity-70 focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-ink">
              {isSubmitting ? 'Sending…' : 'Send enquiry'}
            </button>
            <a href="https://wa.me/263772000000" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white hover:border-signal hover:text-signal focus:outline-none focus:ring-2 focus:ring-signal focus:ring-offset-2 focus:ring-offset-ink">
              WhatsApp
            </a>
          </div>

          {isSubmitSuccessful ? <p className="mt-4 text-sm text-green-400">Thanks for reaching out. We’ll be in touch soon.</p> : null}
        </motion.form>
      </div>
    </section>
  );
}
