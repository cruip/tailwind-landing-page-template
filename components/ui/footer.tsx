import Link from "next/link";
import Logo from "./logo";

export default function Footer({ border = false }: { border?: boolean }) {
  return (
    <footer className="bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`grid gap-8 py-10 md:grid-cols-[1fr_auto] md:items-center ${border ? "border-t border-[#edf1ef]" : ""}`}>
          <div>
            <div className="flex items-center gap-2"><Logo /><span className="text-lg font-bold text-[#17372d]">ميزان</span></div>
            <p className="mt-3 text-sm text-[#718078]">إدارة أموالك، ببساطة وثقة.</p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm font-medium text-[#718078]">
            <Link href="#features" className="hover:text-[#17372d]">المميزات</Link>
            <Link href="#security" className="hover:text-[#17372d]">الأمان</Link>
            <Link href="#pricing" className="hover:text-[#17372d]">الأسعار</Link>
          </nav>
        </div>
        <div className="border-t border-[#edf1ef] py-5 text-xs text-[#98a49e]">© 2026 ميزان. جميع الحقوق محفوظة.</div>
      </div>
    </footer>
  );
}
