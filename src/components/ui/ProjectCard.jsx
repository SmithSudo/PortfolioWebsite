import React from 'react';

export const ProjectCard = ({
  title,
  description,
  year,
  image,
  version,
  stack,
  markerColor = 'bg-electric-blue'
}) => {
  return (
    <article className="flex flex-col flex-1 justify-between gap-6 w-full">
      <div className="pb-4 border-b border-[rgba(34,76,165,0.12)] dark:border-[rgba(255,255,255,0.08)] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <span className={`w-2.5 h-2.5 shrink-0 ${markerColor} border border-[rgba(34,76,165,0.28)] dark:border-[rgba(130,155,255,0.32)]`} aria-hidden="true" />
          <span className="font-code-sm text-[11px] text-[#334155] dark:text-[#cbd5e1] shrink-0">[ {year} ]</span>
          <span className="font-label-bold text-[12px] uppercase tracking-wider text-[#0f172a] dark:text-[#f8fafc] truncate">
            {title}
          </span>
        </div>
        <span className="bg-[rgba(52,48,196,0.08)] border border-[rgba(34,76,165,0.2)] text-[#1e3a8a] dark:bg-[rgba(34,76,165,0.2)] dark:border-[rgba(130,155,255,0.26)] dark:text-[#e0e7ff] font-code-sm text-[11px] px-2.5 py-0.5 shrink-0">
          {version}
        </span>
      </div>

      <div className="flex flex-col md:flex-row flex-1 gap-6 md:gap-8">
        <div className={`h-52 md:h-auto md:min-h-[15.5rem] md:w-5/12 border border-[rgba(34,76,165,0.12)] dark:border-[rgba(255,255,255,0.08)] overflow-hidden relative bg-[rgba(52,48,196,0.04)] dark:bg-[rgba(10,14,38,0.45)] ${!image ? 'flex justify-center items-center' : ''}`}>
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#3430c4] dark:border-[#8eb2ea] z-20" />
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#3430c4] dark:border-[#8eb2ea] z-20" />

          {image ? (
            <img className="w-full h-full object-cover dither-img group-hover:scale-105 transition-transform duration-500" src={image} alt={title} />
          ) : (
            <span className="material-symbols-outlined text-[64px] text-[#334155]/50 dark:text-[#cbd5e1]/40">shopping_cart</span>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 md:w-7/12 py-1">
          <div>
            <h3 className="font-label-bold text-xl md:text-2xl uppercase tracking-[0.04em] mb-4 text-[#0f172a] dark:text-[#f8fafc] group-hover:text-[#3430c4] dark:group-hover:text-[#8eb2ea] transition-colors">
              {title}
            </h3>
            <p className="font-body-lg text-[16px] md:text-[17.5px] leading-[1.65] text-[#334155] dark:text-[#cbd5e1]">
              {description}
            </p>
          </div>
          <div className="pt-4 border-t border-[rgba(34,76,165,0.12)] dark:border-[rgba(255,255,255,0.08)] flex flex-wrap gap-2">
            {stack.map((tech, idx) => (
              <span key={idx} className="bg-[rgba(52,48,196,0.08)] border border-[rgba(34,76,165,0.2)] text-[#1e3a8a] dark:bg-[rgba(34,76,165,0.2)] dark:border-[rgba(130,155,255,0.26)] dark:text-[#e0e7ff] px-2.5 py-1 font-code-sm text-[11px] uppercase tracking-[0.06em]">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
