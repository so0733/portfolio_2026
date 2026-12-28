import { motion } from 'framer-motion';
import { useLayoutEffect, useRef } from 'react';
import { Github, AppWindow, X } from 'lucide-react';
import type { projects } from '@/data/projects';

type Props = { selectedProject: typeof projects[number]; onClose: () => void };

export default function ProjectModal({ selectedProject, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    const dialog = ref.current!;
    const previous = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={event => { event.preventDefault(); onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) onClose(); }}
      className="fixed inset-0 m-auto w-full max-w-4xl rounded-3xl bg-transparent text-white backdrop:bg-[var(--bg)]/80 backdrop:backdrop-blur-md"
    >
      <motion.div
        layoutId={`card-${selectedProject.id}`}
        className="relative max-h-[90dvh] overflow-y-auto rounded-3xl border border-white/10 bg-[#1a1a1a]"
      >
        <button ref={closeRef} type="button" aria-label="상세 닫기" onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-black/50 p-3 text-white backdrop-blur-md hover:bg-black/80">
          <X size={24} />
        </button>
      <div className="mx-auto max-w-4xl p-6 pt-16 md:p-12 lg:p-16">

        {/* 프로젝트 상세 제목 */}
        <motion.h3
          id="project-title" layoutId={`title-${selectedProject.id}`}
          className="mb-10 text-4xl font-black text-white md:text-6xl"
        >
          {selectedProject.label}
        </motion.h3>

        <div className="space-y-16">

          {/* 상세 개요 섹션 */}
          <section>
            <h4 className="mb-4 flex items-center gap-3 text-xl font-bold text-primary">
              <span className="h-[2px] w-8 bg-primary" />
              프로젝트 개요
            </h4>
            <p className="leading-relaxed text-gray-300">
              {selectedProject.desc}
              <br /><br />
              {selectedProject.longDesc}
            </p>
          </section>

          {/* 기술적 문제 해결 섹션 */}
          <section className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h4 className="mb-6 text-xl font-bold text-orange-400">
              Technical Troubleshooting
            </h4>

            <div className="space-y-8">
              <div>
                <div className="mb-2 flex items-center gap-2 text-lg font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-red-500" />
                  문제 상황
                </div>
                <p className="ml-4 text-gray-400">
                  {selectedProject.troubleShooting.problem}
                </p>
              </div>

              <div>
                <div className="mb-2 flex items-center gap-2 text-lg font-bold text-white">
                  <span className="h-2 w-2 rounded-full bg-green-500" />
                  해결 방법
                </div>
                <p className="ml-4 leading-relaxed text-gray-400">
                  {selectedProject.troubleShooting.solution}
                </p>
              </div>
            </div>
          </section>

          {/* 하단 기술 스택 */}
          <div className="flex flex-wrap gap-3">
            {selectedProject.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium text-white/80"
              >
                {t}
              </span>
            ))}
          </div>

          {/* 외부 링크 버튼 */}
          {(selectedProject.github || selectedProject.link) && (
            <div className="flex flex-wrap gap-4 pt-6">
              {selectedProject.github && (
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-black transition hover:scale-105"
                >
                  <Github size={20} /> GitHub
                </a>
              )}

              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white/5"
                >
                  <AppWindow size={20} /> View Site
                </a>
              )}
            </div>
          )}
        </div>
      </div>
      </motion.div>
    </dialog>
  );
}
