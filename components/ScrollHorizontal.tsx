'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { items } from '@/data/items';
import { useHorizontalScroll } from '@/hooks/useHorizontalScroll';

export default function ScrollHorizontal() {
  const { containerRef, trackRef, pinned, x } = useHorizontalScroll();

  return (
    <section
      ref={containerRef}
      className={`relative ${!pinned ? "h-auto" : "h-[300vh]"} bg-[var(--bg)]`}
    >
      {/* 가로로 움직이는 컨테이너 */}
      <div
        className={`
          flex items-center
          ${!pinned
            ? "overflow-x-auto snap-x snap-mandatory scrollbar-hide py-10"
            : "sticky top-0 h-screen overflow-clip"}
        `}
      >
        <motion.div
          ref={trackRef}
          style={{ x: pinned ? x : 0 }}
          className="relative flex w-max shrink-0 gap-6 md:gap-12 px-6 md:px-[10vw]"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              whileHover={!pinned ? {} : { scale: 1.03 }}
              className="
                relative flex-shrink-0
                w-[85vw] h-[500px]
                md:w-[600px] md:h-[600px]
                lg:w-[750px]
                rounded-3xl
                overflow-hidden
                group
                shadow-2xl
                border border-white/10
                snap-center
              "
            >
              {/* 배경 이미지 */}
              <Image
                src={item.image}
                alt={item.label}
                fill
                sizes="(max-width: 767px) 85vw, (max-width: 1023px) 600px, 750px"
                className="
                  object-cover
                  opacity-100
                  transition-transform
                  duration-1000
                  group-hover:scale-[1.1]
                "
              />
              
              {/* 이미지 위 오버레이 (그라데이션) */}
              <div
                className="
                  absolute inset-0
                  opacity-50
                  dark:opacity-80
                  transition-opacity
                  duration-500
                  group-hover:opacity-90
                "
                style={{
                  background: `linear-gradient(to bottom, transparent 30%, ${item.color}cc 100%)`,
                }}
              />

              {/* 텍스트 콘텐츠 영역 */}
              <div className="absolute bottom-10 left-8 right-8 md:bottom-12 md:left-12 z-10">
                <span className="
                  text-white/50
                  font-mono
                  text-base md:text-lg lg:text-xl
                  tracking-[0.3em]
                  uppercase
                  block
                  mb-3
                ">
                  0{item.id}
                </span>

                <h3 className="text-3xl md:text-5xl font-black text-white mb-4 tracking-tighter">
                  {item.label}
                </h3>

                <p className="text-white/90 font-light leading-relaxed max-w-md text-base md:text-xl">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}