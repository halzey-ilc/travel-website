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
  const minDate = new Date().toISOString().split('T')[0];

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
    <div className="rounded-[30px] bg-white p-6 shadow-[0_26px_65px_-25px_rgba(18,39,63,0.35)] text-slate-900">
      <div className="flex flex-col gap-2">
        <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-amber-700">
          {locale === 'ru' ? 'Быстрая заявка' : 'Quick request'}
        </span>
        <h3 className="text-2xl font-black leading-tight">{t.form.title}</h3>
        <p className="max-w-[36rem] text-sm leading-7 text-slate-600">
          {locale === 'ru'
            ? 'Оставьте заявку — мы свяжемся в ближайшее время и поможем подобрать лучший маршрут.'
            : 'Leave a request and we will contact you shortly to help craft the perfect itinerary.'}
        </p>
      </div>

      <form action={onSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="home-fullName">
              {t.form.fullName}
            </label>
            <input
              id="home-fullName"
              name="fullName"
              placeholder={t.form.fullName}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="home-phone">
              {t.form.phone}
            </label>
            <input
              id="home-phone"
              name="phone"
              placeholder={t.form.phone}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="home-email">
              {t.form.email}
            </label>
            <input
              id="home-email"
              name="email"
              type="email"
              placeholder={t.form.email}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="home-travelDate">
              {locale === 'ru' ? 'Дата поездки' : 'Travel date'}
            </label>
            <input
              id="home-travelDate"
              name="travelDate"
              type="date"
              min={minDate}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="home-peopleCount">
              {t.form.people}
            </label>
            <input
              id="home-peopleCount"
              name="peopleCount"
              type="number"
              min={1}
              defaultValue={1}
              placeholder={t.form.people}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 opacity-0" htmlFor="home-submit">
              {t.buttons.send}
            </label>
            <button
              id="home-submit"
              type="submit"
              disabled={isLoading}
              className="inline-flex h-full w-full items-center justify-center rounded-full bg-gradient-to-r from-orange to-orange-dark px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(242,122,28,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-10px_rgba(242,122,28,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? t.buttons.sending : t.buttons.send}
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="home-message">
            {t.form.message}
          </label>
          <textarea
            id="home-message"
            name="message"
            rows={4}
            placeholder={t.form.message}
            className="w-full rounded-[28px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <p className="text-sm text-slate-500">
          {locale === 'ru'
            ? 'Мы ответим в течение рабочего дня.'
            : 'We will reply within one business day.'}
        </p>

        {status === 'success' ? <p className="text-sm text-emerald-600">{t.form.success}</p> : null}
        {status === 'error' ? <p className="text-sm text-red-600">{t.form.error}</p> : null}
      </form>
    </div>
  );
}