import Link from "next/link";
import { type AppLocale, uiDictionary } from "@/lib/i18n";

type HeaderProps = {
  locale: AppLocale;
  siteSetting?: any;
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.52 0 .18 5.34.18 11.91c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.86 11.86 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.5-8.42ZM12.1 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.76.99 1-3.67-.24-.38a9.83 9.83 0 0 1-1.5-5.24c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.9a9.84 9.84 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.4c-.3-.15-1.8-.89-2.08-.99-.28-.1-.49-.15-.69.15-.2.3-.79.99-.97 1.19-.18.2-.36.23-.66.08-.3-.15-1.28-.47-2.43-1.49-.9-.8-1.5-1.79-1.67-2.09-.18-.3-.02-.46.13-.61.14-.14.3-.36.45-.54.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.69-1.66-.95-2.28-.25-.6-.5-.51-.69-.52h-.59c-.2 0-.53.08-.8.38-.28.3-1.06 1.03-1.06 2.5 0 1.48 1.09 2.91 1.24 3.11.15.2 2.14 3.27 5.18 4.58.72.31 1.29.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.8-.74 2.05-1.46.25-.72.25-1.34.18-1.46-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2Zm8.38 1.73H7.87a4.14 4.14 0 0 0-4.14 4.14v8.26a4.14 4.14 0 0 0 4.14 4.14h8.26a4.14 4.14 0 0 0 4.14-4.14V7.87a4.14 4.14 0 0 0-4.14-4.14ZM12 7.33A4.67 4.67 0 1 1 7.33 12 4.67 4.67 0 0 1 12 7.33Zm0 1.73A2.94 2.94 0 1 0 14.94 12 2.95 2.95 0 0 0 12 9.06Zm4.86-2.95a1.12 1.12 0 1 1-1.12 1.12 1.12 1.12 0 0 1 1.12-1.12Z" />
    </svg>
  );
}

const WHATSAPP_URL = "https://wa.me/996755300901";

export function Header({ locale, siteSetting }: HeaderProps) {
  const dict = uiDictionary[locale];
  const instagram = siteSetting?.socialLinks?.find((item: any) => item.platform === "instagram");
  const whatsapp = siteSetting?.socialLinks?.find((item: any) => item.platform === "whatsapp");

  return (
    <header className="sticky top-0 z-50 border-b border-[rgb(var(--line-soft))] bg-white/92 backdrop-blur-xl">
      <div className="container-premium flex items-center justify-between py-4">
        <Link href={`/${locale}`} className="group flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[rgb(var(--line))] bg-white/95 p-1 shadow-[0_14px_35px_rgba(18,39,63,0.14)]">
            <img
              src="/images/unk-travel-logo.svg"
              alt="UNK Travel"
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <div className="text-[16px] font-black leading-none tracking-[-0.03em] text-[rgb(var(--navy))]">
              UNK Nomads
            </div>
            <div className="mt-1 text-[9px] uppercase tracking-[0.24em] text-[rgb(var(--text-muted))]">
              {locale === "ru" ? "Путешествия по Кыргызстану" : "Kyrgyzstan journeys"}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            href={`/${locale}`}
            className="text-sm font-semibold text-[rgb(var(--navy))] transition-colors hover:text-[rgb(var(--orange))]"
          >
            {dict.navigation.home}
          </Link>

          <Link
            href={`/${locale}/tours`}
            className="text-sm font-semibold text-[rgb(var(--navy))] transition-colors hover:text-[rgb(var(--orange))]"
          >
            {dict.navigation.tours}
          </Link>

          <Link
            href={`/${locale}#contact`}
            className="text-sm font-semibold text-[rgb(var(--navy))] transition-colors hover:text-[rgb(var(--orange))]"
          >
            {dict.navigation.contact}
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center rounded-full border border-[rgb(var(--line))] bg-[rgb(var(--bg-soft))] p-1 md:flex">
            <Link
              href="/ru"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                locale === "ru"
                  ? "bg-[rgb(var(--navy))] text-white shadow-sm"
                  : "text-[rgb(var(--navy))] hover:bg-white"
              }`}
            >
              RU
            </Link>

            <Link
              href="/en"
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                locale === "en"
                  ? "bg-[rgb(var(--orange))] text-white shadow-sm"
                  : "text-[rgb(var(--navy))] hover:bg-white"
              }`}
            >
              EN
            </Link>
          </div>

          <a
            href={whatsapp?.url || WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600 transition hover:-translate-y-0.5 hover:bg-emerald-100"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon />
          </a>

          {instagram?.url ? (
            <a
              href={instagram.url}
              target="_blank"
              rel="noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-pink-200 bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50 text-pink-600 transition hover:-translate-y-0.5 hover:from-pink-100 hover:to-orange-100"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>
          ) : null}

          <Link
            href={`/${locale}#contact`}
            className="hidden rounded-full bg-[rgb(var(--orange))] px-4 py-2 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(242,122,28,0.22)] transition hover:-translate-y-0.5 hover:bg-[rgb(var(--orange-dark))] md:inline-flex"
          >
            {locale === "ru" ? "Заявка" : "Request"}
          </Link>
        </div>
      </div>
    </header>
  );
}
