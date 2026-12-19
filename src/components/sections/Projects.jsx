import React from 'react';
import { ProjectCard } from '../ui/ProjectCard';

export const Projects = () => {
  const projectsData = [
    {
      year: '2023',
      status: 'STABLE',
      title: 'Data_Core Visualizer',
      description: 'A high-density data visualization tool built for raw metric analysis. Stripped of all aesthetic fluff.',
      version: 'V 2.4',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl9k0wcnuEoPJCiNYzTaLVZucdtKpCmcnRGM1Q8-AE0lF9rlIGMv1wZptuJgccTw9wwoqxp59AmNQSYhG4a3APXwjE0WAcneNB1lqv3Hr_fUu4vz5XrreIUkVbqOzHPkaeDg_j0xE0pa3vfe1jlM9jgIAVvP9teJGm0m7gnEBDT3s0B8NyPJRMkxD9RTGVbpgHcno1JlhICEkiWOZrw14pYrHlmngPdLymsEuFarLc0Za47pWq8Ka5',
      stack: ['D3.js', 'React'],
      markerColor: 'bg-electric-blue'
    },
    {
      year: '2022',
      status: 'ACTIVE',
      title: 'Terminal Commerce',
      description: 'An e-commerce platform that forces users to checkout via command-line interface. Highly secure, highly hostile UX.',
      version: 'BETA',
      image: '',
      stack: ['Stripe API', 'Node.js'],
      reverse: true,
      markerColor: 'bg-light-on-surface dark:bg-dark-on-surface'
    },
    {
      year: '2020',
      status: 'LEGACY',
      title: 'Protocol_Zero',
      description: 'My initial foray into decentralized mesh networks. A proof of concept that mostly just crashed routers.',
      version: 'ARCHIVE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCbTFxYuR0D-IH9p1hIsX7mhzRnQwlzhd5XtvKMPkd7-K_7niBmWeaoZCjuYjfbEynamcq47uNclPgF84KlcPTFu4NaAKlP5x6ByJBD1xqHi99qvLgivQJEBw9MHMYZv1bqNZtxESo20VzoD_mYmTyNmNkemsmcIouQGDSRjK_xEa6BeDrKIedNDQKKyAGGW2RCaiZxFerLFqCXvotHPphy1SsrtTzz4trDHfmC5lyrs5_e1fTyg22',
      stack: ['Rust', 'WebRTC'],
      markerColor: 'bg-light-secondary dark:bg-dark-outline'
    }
  ];

  return (
    <section className="w-full flex flex-col gap-lg relative z-10 pt-xl bg-light-surface/65 dark:bg-dark-surface/65 border-t border-light-outline dark:border-dark-outline px-md pb-lg" id="projects">
      <div className="flex justify-between items-end mb-md border-b border-light-outline-strong dark:border-dark-outline pb-2">
        <h2 className="font-headline-md text-headline-md uppercase flex items-center gap-2 text-light-on-surface dark:text-dark-on-surface">
          <span className="text-electric-blue dark:text-electric-blue-glow">$</span> cat ./deployed_assets.log
        </h2>
        <a className="font-code-sm text-code-sm flex items-center text-light-secondary dark:text-dark-secondary hover:text-electric-blue dark:hover:text-electric-blue-glow transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-blue" href="#projects">
          VIEW_ALL <span className="material-symbols-outlined text-[16px] ml-1">arrow_forward</span>
        </a>
      </div>
      
      <div className="relative flex flex-col gap-xl py-lg">
        {/* Timeline Spine */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0 border-l-2 border-dashed border-light-outline dark:border-dark-outline -translate-x-1/2"></div>
        
        {projectsData.map((project, idx) => (
          <ProjectCard key={idx} {...project} />
        ))}
      </div>
    </section>
  );
};
