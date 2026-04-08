import { type AppLocale, uiDictionary } from '@/lib/i18n';
import type { SiteSetting } from '@/types/cms';

type FooterProps = {
  locale: AppLocale;
  siteSetting: SiteSetting | null;
};

export function Footer({ locale, siteSetting }: FooterProps) {
  const t = uiDictionary[locale];

  return (
    <footer id="footer" className="mt-24 bg-[color:var(--primary-strong)] py-16 text-white">
      <div className="container grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[color:var(--accent)] text-lg font-black text-white">
              U
            </div>
            <div>
              <div className="text-xl font-black">{siteSetting?.siteName ?? 'UNK Travel'}</div>
              <div className="text-xs uppercase tracking-[0.24em] text-white/50">Travel brand</div>
            </div>
          </div>

          <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
            {locale === 'ru'
              ? 'Современный travel-проект по Кыргызстану с управляемым контентом, мультиязычностью и production-архитектурой.'
              : 'A modern travel project for Kyrgyzstan with manageable content, multilingual support and a production-ready architecture.'}
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/50">
            {locale === 'ru' ? 'Контакты' : 'Contacts'}
          </h4>
          <div className="mt-5 space-y-3 text-sm text-white/80">
            <p>{siteSetting?.defaultPhone ?? '+996 700 00 00 00'}</p>
            <p>{siteSetting?.secondaryPhone ?? '+996 555 00 00 00'}</p>
            <p>{siteSetting?.email ?? 'info@unktravel.com'}</p>
            <p>{siteSetting?.address ?? 'Bishkek, Kyrgyzstan'}</p>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-white/50">
            {locale === 'ru' ? 'Соцсети' : 'Social'}
          </h4>
          <div className="mt-5 space-y-3 text-sm text-white/80">
            {(siteSetting?.socialLinks ?? []).map((item) => (
              <a key={item.id} href={item.url} target="_blank" rel="noreferrer" className="block hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container mt-12 border-t border-white/10 pt-6 text-sm text-white/45">
        © {new Date().getFullYear()} {siteSetting?.siteName ?? 'UNK Travel'} — {t.footer.rights}
      </div>
    </footer>
  );
}