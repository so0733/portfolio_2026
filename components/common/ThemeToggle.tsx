'use client'; // 이 컴포넌트는 브라우저에서 동작함

import { useTheme } from 'next-themes'; // 현재 설정된 테마 정보를 읽어옴

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}

      className="
        fixed bottom-6 right-6 z-[100]
        flex h-10 w-10 items-center justify-center
        rounded-full
        bg-white dark:bg-[#1f2933]
        shadow-lg
        transition-all
        hover:scale-110 active:scale-95
        cursor-pointer group
      "
      aria-label="화면 테마 전환" /* 스크린 리더용 접근성 라벨 */
    >
      <span className="text-lg transition-transform duration-300 group-hover:rotate-12">
        <span aria-hidden className="hidden dark:inline">☀️</span>
        <span aria-hidden className="dark:hidden">🌙</span>
      </span>
    </button>
  );
}