import Link from "next/link";
import Logo from "./logo";

export default function Header() {
  return (
    <header className="fixed top-3 z-30 w-full md:top-5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-16 items-center justify-between gap-5 rounded-2xl border border-[#dfe8e4] bg-white/95 px-4 shadow-[0_10px_40px_rgba(21,56,45,.08)] backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Logo />
            <span className="text-xl font-bold text-[#17372d]">ميزان</span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-[#5c6e67] md:flex">
            <a className="transition hover:text-[#17372d]" href="#features">المميزات</a>
            <a className="transition hover:text-[#17372d]" href="#security">الأمان</a>
            <a className="transition hover:text-[#17372d]" href="#pricing">الأسعار</a>
          </nav>
          <ul className="flex items-center justify-end gap-2">
            <li>
              <Link href="/signin" className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-[#17372d] transition hover:bg-[#edf4f0] sm:inline-flex">تسجيل الدخول</Link>
            </li>
            <li>
              <Link href="/signup" className="inline-flex rounded-xl bg-[#17372d] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#20523f]">ابدأ مجاناً</Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
