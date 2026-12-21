import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#17372d]" aria-label="ميزان">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3v18M5.5 7.5h13M7 7.5l-3 7h6l-3-7Zm10 0-3 7h6l-3-7ZM8 21h8" stroke="#b9f5d0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </Link>
  );
}
