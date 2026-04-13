'use client';

import { useState } from 'react';
import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';

type HomeRequestFormProps = {
  locale: AppLocale;
  tourTitle?: string | null;
};

export function HomeRequestForm({ locale, tourTitle = null }: HomeRequestFormProps) {
  const t = uiDictionary[locale];
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  async function onSubmit(formData: FormData) {
    setIsLoading(true);
    setStatus('idle');

    const payload = {
      fullName: String(formData.get('fullName') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      email: String(formData.get('email') ?? ''),
      travelDate: String(formData.get('travelDate') ?? ''),
      peopleCount: Number(formData.get('peopleCount') ?? 1),
      message: String(formData.get('message') ?? ''),
      tourTitle,
      source: 'homepage'
    };

    try {
      const response = await fetch('/api/lead-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="shadow-strong rounded-[30px] bg-white p-6 text-slate-900">
      <h3 className="text-2xl font-black">{t.form.title}</h3>

      <form action={onSubmit} className="mt-6 grid gap-4">
        <input
          name="fullName"
          placeholder={t.form.fullName}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
          required
        />

        <input
          name="phone"
          placeholder={t.form.phone}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
          required
        />

        <input
          name="email"
          type="email"
          placeholder={t.form.email}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <input
            name="travelDate"
            type="date"
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
          />

          <input
            name="peopleCount"
            type="number"
            min={1}
            defaultValue={1}
            placeholder={t.form.people}
            className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
          />
        </div>

        <textarea
          name="message"
          rows={4}
          placeholder={t.form.message}
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-slate-400"
        />

        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex justify-center rounded-full bg-[color:var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[color:var(--accent-strong)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? t.buttons.sending : t.buttons.send}
        </button>

        {status === 'success' ? <p className="text-sm text-emerald-600">{t.form.success}</p> : null}
        {status === 'error' ? <p className="text-sm text-red-600">{t.form.error}</p> : null}
      </form>
    </div>
  );
}