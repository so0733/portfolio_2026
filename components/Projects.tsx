'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { projects } from '@/data/projects';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';
import ProjectCard from './projects/ProjectCard';
import ProjectModal from './projects/ProjectModal';

export default function Projects() {
  const { containerRef, trackRef, pinned, x, reveal } = useHorizontalScroll();
  const [selected, setSelected] = useState<typeof projects[number] | null>(null);

  return (
    <section id="projects" className="bg-[var(--bg)] py-24 relative">
      {/* 섹션 헤더 영역 */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">
        <div className="mb-16 text-left group">
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text)] tracking-tight">
            Projects <span className="gradient-text">Work</span>
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gradient-to-r from-primary via-primary to-transparent transition-all duration-700 group-hover:w-64" />
        </div>
      </div>

      <section ref={containerRef} className={pinned ? 'relative h-[400vh]' : 'relative'}>
        <div className={pinned
          ? 'sticky top-0 h-screen flex items-center overflow-clip'
          : 'flex items-center overflow-x-auto snap-x snap-mandatory py-10'}>
          <motion.div
            ref={trackRef}
            onFocusCapture={reveal}
            style={{ x: pinned ? x : 0 }}
            className="relative flex w-max shrink-0 gap-12 px-[10vw]"
          >
            {projects.map(project => (
              <ProjectCard key={project.id} project={project} onOpen={() => setSelected(project)} />
            ))}
          </motion.div>
        </div>
      </section>
      {selected && <ProjectModal selectedProject={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
