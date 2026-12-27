export default function SectionHeading({
  title,
  subtitle,
  icon: Icon,
  align = 'center',
  light = false,
}) {
  if (align === 'left') {
    return (
      <div className="mb-8">
        <div className="flex items-center gap-2.5">
          {Icon && (
            <Icon
              className={`w-6 h-6 shrink-0 ${light ? 'text-[#FFC107]' : 'text-[#990B15]'}`}
            />
          )}
          <h2
            className={`font-heading font-extrabold text-2xl sm:text-3xl tracking-tight ${
              light ? 'text-white' : 'text-[#650B0B]'
            }`}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className={`mt-1.5 text-sm sm:text-base ${light ? 'text-white/80' : 'text-[#6B5C5C]'}`}>
            {subtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="text-center max-w-3xl mx-auto mb-10">
      <div className="flex items-center justify-center gap-3 sm:gap-4">
        <span
          className={`hidden sm:block h-[2px] w-12 md:w-20 rounded-full ${
            light ? 'bg-[#F5C451]/60' : 'bg-[#990B15]/40'
          }`}
        />
        <div className="flex items-center gap-2.5">
          {Icon && (
            <Icon
              className={`w-6 h-6 shrink-0 ${light ? 'text-[#FFC107]' : 'text-[#990B15]'}`}
            />
          )}
          <h2
            className={`font-heading font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight ${
              light ? 'text-white' : 'text-[#650B0B]'
            }`}
          >
            {title}
          </h2>
        </div>
        <span
          className={`hidden sm:block h-[2px] w-12 md:w-20 rounded-full ${
            light ? 'bg-[#F5C451]/60' : 'bg-[#990B15]/40'
          }`}
        />
      </div>
      {subtitle && (
        <p
          className={`mt-2 text-sm sm:text-base font-medium ${
            light ? 'text-white/85' : 'text-[#6B5C5C]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
