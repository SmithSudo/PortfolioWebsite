import React from 'react';
import { ProjectCard } from '../ui/ProjectCard';
import ScrollStack, { ScrollStackItem } from '../ui/ScrollStack';

export const Projects = () => {
  const projectsData = [
    {
      year: '2023',
      title: 'Data_Core Visualizer',
      description: 'A high-density data visualization tool built for raw metric analysis. Stripped of all aesthetic fluff.',
      version: 'V 2.4',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl9k0wcnuEoPJCiNYzTaLVZucdtKpCmcnRGM1Q8-AE0lF9rlIGMv1wZptuJgccTw9wwoqxp59AmNQSYhG4a3APXwjE0WAcneNB1lqv3Hr_fUu4vz5XrreIUkVbqOzHPkaeDg_j0xE0pa3vfe1jlM9jgIAVvP9teJGm0m7gnEBDT3s0B8NyPJRMkxD9RTGVbpgHcno1JlhICEkiWOZrw14pYrHlmngPdLymsEuFarLc0Za47pWq8Ka5',
      stack: ['D3.js', 'React'],
      markerColor: 'bg-electric-blue'
    },
    {
      year: '2022',
      title: 'Terminal Commerce',
      description: 'An e-commerce platform that forces users to checkout via command-line interface. Highly secure, highly hostile UX.',
      version: 'BETA',
      image: '',
      stack: ['Stripe API', 'Node.js'],
      markerColor: 'bg-light-on-surface dark:bg-dark-on-surface'
    },
    {
      year: '2020',
      title: 'Protocol_Zero',
      description: 'My initial foray into decentralized mesh networks. A proof of concept that mostly just crashed routers.',
      version: 'ARCHIVE',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCbTFxYuR0D-IH9p1hIsX7mhzRnQwlzhd5XtvKMPkd7-K_7niBmWeaoZCjuYjfbEynamcq47uNclPgF84KlcPTFu4NaAKlP5x6ByJBD1xqHi99qvLgivQJEBw9MHMYZv1bqNZtxESo20VzoD_mYmTyNmNkemsmcIouQGDSRjK_xEa6BeDrKIedNDQKKyAGGW2RCaiZxFerLFqCXvotHPphy1SsrtTzz4trDHfmC5lyrs5_e1fTyg22',
      stack: ['Rust', 'WebRTC'],
      markerColor: 'bg-light-secondary dark:bg-dark-outline'
    }
  ];

  return (
    <section className="w-full flex flex-col gap-lg relative z-10 pt-xl bg-transparent px-md pb-lg" id="projects">
      <div className="flex flex-wrap justify-between items-end gap-4 mb-md">
        <div className="inline-flex flex-col items-start max-w-full">
          <h2 className="font-['Space_Grotesk',sans-serif] text-[30px] sm:text-[36px] md:text-[42px] font-bold uppercase tracking-[0.09em] leading-[1.2] text-[#0f172a] dark:text-[#f1f5f9] text-left dark:[text-shadow:0_2px_18px_rgba(6,9,17,0.85),0_1px_3px_rgba(6,9,17,0.95)]">
            MY{' '}
            <span className="inline-block whitespace-nowrap dark:text-white [text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35)] dark:[text-shadow:-1.5px_0_0_rgba(56,189,248,0.85),1.5px_0_0_rgba(251,146,60,0.85),0_0_22px_rgba(91,140,255,0.35),0_2px_18px_rgba(6,9,17,0.85),0_1px_3px_rgba(6,9,17,0.95)]">
              PROJECTS
            </span>
          </h2>
          <div
            aria-hidden="true"
            className="mt-2 w-full flex items-center pointer-events-none dark:[filter:drop-shadow(0_0_12px_rgba(59,130,246,0.45))_drop-shadow(0_1px_3px_rgba(6,9,17,0.95))_drop-shadow(0_2px_12px_rgba(6,9,17,0.85))]"
          >
            <span className="w-1 h-1 shrink-0 bg-[#0055FF] dark:bg-[#3B82F6]" />
            <span className="h-[2px] flex-1 bg-[linear-gradient(to_right,#0055FF_0%,transparent_100%)] dark:bg-[linear-gradient(to_right,#3B82F6_0%,rgba(56,189,248,0.5)_55%,transparent_100%)]" />
          </div>
        </div>
      </div>
      
      <ScrollStack
        useWindowScroll={true}
        stackPosition="12%"
        itemStackDistance={22}
        itemDistance={100}
        holdDistance={160}
      >
        {projectsData.map((project) => (
          <ScrollStackItem
            key={project.title}
            data-no-ghostfibers
            itemClassName="group cursor-pointer"
          >
            <ProjectCard {...project} />
          </ScrollStackItem>
        ))}
      </ScrollStack>
    </section>
  );
};
