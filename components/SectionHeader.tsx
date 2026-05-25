type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-2xl font-semibold uppercase tracking-[0.3em] text-[#038839]  dark:text-amber-200">
        {eyebrow}
      </p>
      {title && (
        <h2 className="text-lg sm:text-lg md:text-md leading-tight text-slate-900 dark:text-stone-50 font-semibold">
          {title}
        </h2>
      )}
      {description && (
        <p className="text-base leading-7 text-slate-600 dark:text-stone-300 sm:text-md">
          {description}
        </p>
      )}
    </div>
  );
}
