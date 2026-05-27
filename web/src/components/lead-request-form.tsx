'use client';

import { useState, type FormEvent } from 'react';
import type { AppLocale } from '@/lib/i18n';
import { uiDictionary } from '@/lib/i18n';

type LeadRequestFormProps = {
  locale: AppLocale;
  tourTitle: string;
};

const WHATSAPP_NUMBER = '996755300901';

export function LeadRequestForm({ locale, tourTitle }: LeadRequestFormProps) {
  const t = uiDictionary[locale];
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const minDate = new Date().toISOString().split('T')[0];

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setStatus('idle');

    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get('fullName') ?? '');
    const phone = String(formData.get('phone') ?? '');
    const email = String(formData.get('email') ?? '');
    const travelDate = String(formData.get('travelDate') ?? '');
    const peopleCount = Number(formData.get('peopleCount') ?? 1) || 1;
    const message = String(formData.get('message') ?? '');

    const whatsappMessage = `${locale === 'ru' ? 'Заявка на тур' : 'Tour request'}: ${tourTitle}\n${t.form.fullName}: ${fullName}\n${t.form.phone}: ${phone}\n${t.form.email}: ${email}\n${locale === 'ru' ? 'Дата поездки' : 'Travel date'}: ${travelDate || '-'}\n${t.form.people}: ${peopleCount}\n${t.form.message}: ${message}`;
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    try {
      window.open(whatsappUrl, '_blank');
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
          {locale === 'ru' ? 'Заявка на тур' : 'Tour request'}
        </span>
        <h3 className="text-2xl font-black leading-tight">{t.form.title}</h3>
        <p className="max-w-[36rem] text-sm leading-7 text-slate-600">
          {locale === 'ru'
            ? 'Заполните форму, и мы поможем вам подготовить идеальный маршрут.'
            : 'Complete the form and we will help shape the ideal route.'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="lead-fullName">
              {t.form.fullName}
            </label>
            <input
              id="lead-fullName"
              name="fullName"
              placeholder={t.form.fullName}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="lead-phone">
              {t.form.phone}
            </label>
            <input
              id="lead-phone"
              name="phone"
              placeholder={t.form.phone}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              required
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="lead-email">
              {t.form.email}
            </label>
            <input
              id="lead-email"
              name="email"
              placeholder={t.form.email}
              type="email"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="lead-travelDate">
              {locale === 'ru' ? 'Дата поездки' : 'Travel date'}
            </label>
            <input
              id="lead-travelDate"
              name="travelDate"
              type="date"
              min={minDate}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700" htmlFor="lead-peopleCount">
              {t.form.people}
            </label>
            <input
              id="lead-peopleCount"
              name="peopleCount"
              type="number"
              min={1}
              defaultValue={1}
              placeholder={t.form.people}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
            />
       </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 opacity-0" htmlFor="lead-submit">
              Отправить
            </label>
            <button
              id="lead-submit"
              type="submit"
              disabled={isLoading}
              className="inline-flex h-11 w-full items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_18px_40px_-20px_rgba(242,122,28,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_20px_45px_-10px_rgba(242,122,28,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Отправка..." : "Отправить"}
            </button>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold text-slate-700" htmlFor="lead-message">
            {t.form.message}
          </label>
          <textarea
            id="lead-message"
            name="message"
            rows={5}
            placeholder={t.form.message}
            className="w-full rounded-[28px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <p className="text-sm text-slate-500">
          {locale === 'ru'
            ? 'Мы свяжемся с вами в ближайшее рабочее время.'
            : 'We will get back to you during the next business day.'}
        </p>

        {status === 'success' ? <p className="text-sm text-emerald-600">{t.form.success}</p> : null}
        {status === 'error' ? <p className="text-sm text-red-600">{t.form.error}</p> : null}
      </form>
    </div>
  );
}