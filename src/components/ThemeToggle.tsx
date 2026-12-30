"use client";

export default function ThemeToggle() {
  // 현재 테마는 <html>의 dark 클래스가 결정하고, 아이콘도 CSS로 전환합니다.
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch {
      // 저장소를 쓸 수 없어도 현재 화면의 전환은 유지됩니다.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="밝은 화면 / 어두운 화면 전환"
      className="flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-lg transition-colors hover:border-emerald-600 dark:border-stone-700 dark:bg-stone-800 dark:hover:border-emerald-400"
    >
      <span aria-hidden="true" className="dark:hidden">
        🌙
      </span>
      <span aria-hidden="true" className="hidden dark:inline">
        ☀️
      </span>
    </button>
  );
}
