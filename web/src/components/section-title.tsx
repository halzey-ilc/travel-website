// type SectionTitleProps = {
//   eyebrow?: string;
//   title: string;
//   description?: string;
//   align?: 'left' | 'center';
// };

// export function SectionTitle({
//   eyebrow,
//   title,
//   description,
//   align = 'left'
// }: SectionTitleProps) {
//   return (
//     <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
//       {eyebrow ? (
//         <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--accent)]">
//           {eyebrow}
//         </p>
//       ) : null}

//       <h2 className="text-balance text-3xl font-black tracking-tight text-slate-950 md:text-5xl">
//         {title}
//       </h2>

//       {description ? <p className="mt-4 text-base leading-8 text-slate-600">{description}</p> : null}
//     </div>
//   );
// }



type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'dark'
}: SectionTitleProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-[color:var(--accent)]">{eyebrow}</p>
      ) : null}

      <h2
        className={`text-balance text-3xl font-black tracking-tight md:text-5xl ${
          tone === 'light' ? 'text-white' : 'text-[#0A2236]'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p className={`mt-4 text-base leading-8 ${tone === 'light' ? 'text-white/75' : 'text-slate-600'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}