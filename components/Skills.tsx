import Image from 'next/image';
import { SKILL_DATA } from '@/data/skills';

export default function Skills() {
  return (
    // 전체 스킬 섹션
    <section id="skills" className="py-32 w-full bg-background">
      {/* 최대 폭 제한 + 좌우 여백 */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24">

        {/* 섹션 타이틀 */}
        <div className="mb-16 text-left group">
          <h2 className="text-4xl md:text-5xl font-black text-[var(--text)] tracking-tight">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gradient-to-r from-primary via-primary to-transparent transition-all duration-700 group-hover:w-64" />
        </div>

        {/* 카테고리 그리드 레이아웃 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-12">

          {/* 카테고리 반복 렌더링 */}
          {SKILL_DATA.map((group) => (
            <div key={group.category} className="flex flex-col">

              {/* 카테고리 제목 */}
              <h3 className="text-sm font-bold text-[var(--text-muted)] tracking-[0.25em] uppercase mb-8 
                             opacity-60 border-l-2 border-primary/40 pl-3">
                {group.category}
              </h3>

              {/* 스킬 리스트 */}
              <div className="flex flex-col gap-6">
                {group.skills.map((skill) => (
                  <div key={skill.name} tabIndex={0} className="skill group relative flex flex-col gap-2">

                    {/* 상단: 아이콘 + 기술명 */}
                    <div className="flex items-center gap-4 transition-transform duration-300 
                                    group-hover:-translate-y-1">
                      <div className="w-10 h-10 flex items-center justify-center p-1 
                                      bg-white/5 rounded-lg border border-white/10
                                      group-hover:border-primary/50 transition-colors">
                        <Image unoptimized width={28} height={28}
                          src={skill.icon}
                          alt=""
                          className="w-7 h-7 object-contain"
                        />
                      </div>

                      <span className="text-lg font-semibold text-[var(--text)] 
                                       group-hover:text-primary transition-colors">
                        {skill.name}
                      </span>
                    </div>

                    {/* 하단 설명 영역 */}
                    <div className="overflow-hidden">
                      <p
                        className="skill-description text-[13px] md:text-base text-[var(--text-muted)] leading-relaxed max-h-96 mt-2 pl-14 transition-all duration-300"
                      >
                        {/* 설명 문장을 콤마(,) 기준으로 나눠 목록처럼 표시 */}
                        {skill.desc.split(',').map((text, index) => (
                          <span key={index} className="block">
                            • {text.trim()}
                          </span>
                        ))}
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}