import Link from "next/link";
import { uiDictionary, type AppLocale } from "@/lib/i18n";

type FooterProps = {
  locale: AppLocale;
};

export default function Footer({ locale }: FooterProps) {
  const dict = uiDictionary[locale];

  return (
    <footer
      id="footer"
      className="mt-16 border-t border-[rgb(var(--line))] bg-[rgb(var(--surface))]"
    >
      <div className="container-premium py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgb(var(--navy))] text-lg font-black text-white shadow-sm">
                U
              </div>

              <div>
                <div className="text-[28px] font-black leading-none tracking-[-0.03em] text-[rgb(var(--navy))]">
                  UNK Travel
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[rgb(var(--text-muted))]">
                  Nomad Experience
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-[420px] text-[15px] leading-8 text-[rgb(var(--text-soft))]">
              {locale === "ru"
                ? "Премиальные путешествия по Кыргызстану с сильной визуальной подачей, красивыми маршрутами и аккуратной организацией."
                : "Premium journeys across Kyrgyzstan with refined visual storytelling, elegant routes, and reliable organization."}
            </p>
          </div>

          <div>
            <h4 className="text-[20px] font-semibold tracking-[-0.02em] text-[rgb(var(--navy))]">
              {locale === "ru" ? "Навигация" : "Navigation"}
            </h4>

            <div className="mt-5 space-y-4 text-[15px] text-[rgb(var(--text-soft))]">
              <Link
                href={`/${locale}`}
                className="block hover:text-[rgb(var(--navy))]"
              >
                {dict.navigation.home}
              </Link>

              <Link
                href={`/${locale}/tours`}
                className="block hover:text-[rgb(var(--navy))]"
              >
                {dict.navigation.tours}
              </Link>

              <Link
                href={`/${locale}#contact`}
                className="block hover:text-[rgb(var(--navy))]"
              >
                {dict.navigation.contact}
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-[20px] font-semibold tracking-[-0.02em] text-[rgb(var(--navy))]">
              {locale === "ru" ? "Контакты" : "Contact"}
            </h4>

            <div className="mt-5 space-y-4 text-[15px] leading-7 text-[rgb(var(--text-soft))]">
              <div>
                <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                  {locale === "ru" ? "Телефон" : "Phone"}
                </div>
                <div className="mt-1 text-[rgb(var(--navy))]">+996 555 00 00 00</div>
              </div>

              <div>
                <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                  Email
                </div>
                <div className="mt-1 text-[rgb(var(--navy))]">hello@unktravel.com</div>
              </div>

              <div>
                <div className="text-[12px] uppercase tracking-[0.22em] text-[rgb(var(--text-muted))]">
                  {locale === "ru" ? "Локация" : "Location"}
                </div>
                <div className="mt-1 text-[rgb(var(--navy))]">
                  {locale === "ru" ? "Бишкек, Кыргызстан" : "Bishkek, Kyrgyzstan"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[rgb(var(--line))] pt-6">
          <div className="flex flex-col gap-2 text-[14px] text-[rgb(var(--text-muted))] md:flex-row md:items-center md:justify-between">
            <div>© 2026 UNK Travel</div>
            <div>
              {locale === "ru" ? "Все права защищены" : "All rights reserved"}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}