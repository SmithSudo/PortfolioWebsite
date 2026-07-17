import React from 'react';

export const ProjectCard = ({ 
  title, 
  description, 
  status, 
  year, 
  image, 
  version, 
  stack, 
  reverse = false,
  markerColor = 'bg-primary'
}) => {
  const rowClass = reverse ? 'md:flex-row-reverse' : 'md:flex-row';
  const textSideClass = reverse ? 'md:pl-xl items-start text-left' : 'md:pr-xl items-end text-right';
  const cardSideClass = reverse ? 'md:pr-xl' : 'md:pl-xl';
  const hoverTranslate = reverse ? 'hover:-translate-x-1' : 'hover:translate-x-1';
  
  const statusColors = {
    'STABLE': 'bg-secondary-container',
    'ACTIVE': 'bg-primary-fixed',
    'LEGACY': 'bg-surface-variant'
  };
  const statusColor = statusColors[status] || 'bg-surface';

  return (
    <div className={`relative flex flex-col ${rowClass} items-center gap-lg w-full`}>
      <div className={`absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 ${markerColor} brutal-border z-20`}></div>
      
      <div className={`w-full md:w-1/2 flex flex-col ${textSideClass}`}>
        <span className="font-code-sm text-primary mb-1">[ {year} ]</span>
        <div className={`brutal-border ${statusColor} px-2 py-0.5 text-[10px] font-label-bold mb-2`}>
          STATUS: {status}
        </div>
      </div>
      
      <div className={`w-full md:w-1/2 ${cardSideClass}`}>
        <article className={`flex flex-col brutal-border-4 bg-surface brutal-shadow-lg group ${hoverTranslate} transition-transform cursor-pointer`}>
          <div className={`h-48 border-b-4 border-on-surface overflow-hidden relative ${!image ? 'bg-secondary-container flex justify-center items-center' : ''}`}>
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary z-20"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary z-20"></div>
            
            {image ? (
              <img className="w-full h-full object-cover dither-img group-hover:scale-105 transition-transform duration-500" src={image} alt={title} />
            ) : (
              <span className="material-symbols-outlined text-[64px] text-on-surface opacity-50">shopping_cart</span>
            )}
            
            <div className="absolute top-2 right-2 bg-on-surface text-surface font-code-sm px-2 py-1">{version}</div>
          </div>
          <div className="p-md flex flex-col">
            <h3 className="font-label-bold text-label-bold uppercase mb-2 group-hover:text-primary transition-colors">{title}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-4">{description}</p>
            <div className="flex gap-2">
              {stack.map((tech, idx) => (
                <span key={idx} className="border border-on-surface px-1 font-code-sm text-[10px] uppercase">{tech}</span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
