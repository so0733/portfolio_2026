import { motion } from 'framer-motion';
import Image from 'next/image';
import { Github, AppWindow } from 'lucide-react';
import type { projects } from '@/data/projects';

type Props = { project: typeof projects[number]; onOpen: () => void };

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <motion.div
      data-card
      layoutId={`card-${project.id}`}
      className="relative flex-shrink-0 w-[85vw] h-[550px] md:w-[min(700px,90vw)] md:h-[600px] rounded-3xl overflow-hidden group shadow-2xl border border-white/10 snap-center cursor-pointer"
    >
      {/* 프로젝트 배경 이미지 */}
      <Image
        src={project.image}
        alt={project.label}
        fill
        sizes="(max-width: 767px) 85vw, 700px"
        className="object-cover transition-transform duration-1000 group-hover:scale-110"
      />

      {/* 오버레이 그라데이션 */}
      <div
        className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-80"
        style={{
          background: `linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.4) 70%, ${project.color}33 100%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

      {/* 카드 정보 텍스트 영역 */}
      <div className="absolute inset-0 p-5 md:p-12 flex flex-col justify-end">
        <motion.h3 layoutId={`title-${project.id}`} className="text-4xl md:text-5xl font-black text-white mb-4">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={project.label + ' 상세 보기'}
            onClick={onOpen}
            className="text-left cursor-pointer after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-4 focus-visible:after:ring-inset focus-visible:after:ring-blue-400"
          >
            {project.label}
          </button>
        </motion.h3>

        <p className="text-white/70 max-w-md mb-8 line-clamp-2">
          {project.desc}
        </p>

        {/* 기술 스택 태그 */}
        <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-3 py-1 bg-white/10 backdrop-blur-md border border-white/10 text-white/90 rounded-md text-xs font-medium"
              >
                {t}
              </span>
            ))}
          </div>

          {/* 외부 링크 버튼 영역 */}
          {(project.github || project.link) && (
            <div className="relative flex w-fit flex-wrap gap-3">

              {/* GitHub 버튼 */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 sm:px-5 py-2.5 bg-white text-black rounded-full font-bold text-sm hover:bg-gray-200 transition-colors"
                >
                  <Github size={18} /> GitHub
                </a>
              )}

              {/* View Site 버튼 */}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 sm:px-5 py-2.5 border border-white/20 text-white rounded-full font-bold text-sm hover:bg-white/10 transition-colors"
                >
                  <AppWindow  size={18} /> View Site
                </a>
              )}

            </div>
          )}
      </div>
    </motion.div>
  );
}
