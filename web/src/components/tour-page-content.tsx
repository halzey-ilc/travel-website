// import type { AppLocale } from '@/lib/i18n';
// import { uiDictionary } from '@/lib/i18n';
// import type { Tour } from '@/types/cms';
// import { LeadRequestForm } from '@/components/lead-request-form';

// type TourPageContentProps = {
//   locale: AppLocale;
//   tour: Tour;
// };

// export function TourPageContent({ locale, tour }: TourPageContentProps) {
//   const t = uiDictionary[locale];

//   return (
//     <section className="section-space">
//       <div className="container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
//         <div className="space-y-8">
//           <div className="card-shadow rounded-[30px] border border-slate-200 bg-white p-6">
//             <h2 className="text-3xl font-black text-slate-950">
//               {locale === 'ru' ? 'Описание тура' : 'Tour overview'}
//             </h2>
//             <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">{tour.description}</p>
//           </div>

//           {tour.dayPlan && tour.dayPlan.length > 0 ? (
//             <div className="card-shadow rounded-[30px] border border-slate-200 bg-white p-6">
//               <h2 className="text-3xl font-black text-slate-950">{t.labels.itinerary}</h2>
//               <div className="mt-6 space-y-4">
//                 {tour.dayPlan.map((item) => (
//                   <div key={item.id} className="rounded-[24px] bg-slate-50 p-5">
//                     <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
//                       {locale === 'ru' ? `День ${item.dayNumber}` : `Day ${item.dayNumber}`}
//                     </div>
//                     <h3 className="mt-2 text-xl font-bold text-slate-950">{item.title}</h3>
//                     <p className="mt-3 text-base leading-7 text-slate-600">{item.description}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           ) : null}

//           <div className="grid gap-8 md:grid-cols-2">
//             <div className="card-shadow rounded-[30px] border border-slate-200 bg-white p-6">
//               <h2 className="text-2xl font-black text-slate-950">{t.labels.included}</h2>
//               <ul className="mt-5 space-y-3 text-base text-slate-600">
//                 {(tour.included ?? []).map((item, index) => (
//                   <li key={`${item}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3">
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div className="card-shadow rounded-[30px] border border-slate-200 bg-white p-6">
//               <h2 className="text-2xl font-black text-slate-950">{t.labels.excluded}</h2>
//               <ul className="mt-5 space-y-3 text-base text-slate-600">
//                 {(tour.excluded ?? []).map((item, index) => (
//                   <li key={`${item}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3">
//                     {item}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         <div>
//           <LeadRequestForm locale={locale} tourTitle={tour.title} />
//         </div>
//       </div>
//     </section>
//   );
// }



import type { AppLocale } from '@/lib/i18n';
import type { Tour } from '@/types/cms';
import { LeadRequestForm } from '@/components/lead-request-form';

type TourPageContentProps = {
  locale: AppLocale;
  tour: Tour;
};

export function TourPageContent({ locale, tour }: TourPageContentProps) {
  return (
    <section className="section-space">
      <div className="container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <div className="shadow-soft rounded-[30px] border border-slate-200 bg-white p-6">
            <h2 className="text-3xl font-black text-slate-950">
              {locale === 'ru' ? 'Описание тура' : 'Tour overview'}
            </h2>
            <p className="mt-5 whitespace-pre-line text-base leading-8 text-slate-600">{tour.description}</p>
          </div>

          {tour.dayPlan && tour.dayPlan.length > 0 ? (
            <div className="shadow-soft rounded-[30px] border border-slate-200 bg-white p-6">
              <h2 className="text-3xl font-black text-slate-950">{locale === 'ru' ? 'Маршрут' : 'Itinerary'}</h2>
              <div className="mt-6 space-y-4">
                {tour.dayPlan.map((item) => (
                  <div key={item.id} className="rounded-[24px] bg-slate-50 p-5">
                    <div className="text-sm font-semibold uppercase tracking-[0.18em] text-[color:var(--accent)]">
                      {locale === 'ru' ? `День ${item.dayNumber}` : `Day ${item.dayNumber}`}
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="grid gap-8 md:grid-cols-2">
            <div className="shadow-soft rounded-[30px] border border-slate-200 bg-white p-6">
              <h2 className="text-2xl font-black text-slate-950">{locale === 'ru' ? 'Включено' : 'Included'}</h2>
              <ul className="mt-5 space-y-3 text-base text-slate-600">
                {(tour.included ?? []).map((item, index) => (
                  <li key={`${item}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="shadow-soft rounded-[30px] border border-slate-200 bg-white p-6">
              <h2 className="text-2xl font-black text-slate-950">{locale === 'ru' ? 'Не включено' : 'Excluded'}</h2>
              <ul className="mt-5 space-y-3 text-base text-slate-600">
                {(tour.excluded ?? []).map((item, index) => (
                  <li key={`${item}-${index}`} className="rounded-2xl bg-slate-50 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <LeadRequestForm locale={locale} tourTitle={tour.title} />
        </div>
      </div>
    </section>
  );
}