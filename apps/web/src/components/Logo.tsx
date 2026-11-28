import Link from "next/link";
import { Compass } from "./icons";

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 ${light ? "text-white" : "text-ocean dark:text-white"}`}>
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet text-white shadow-glow">
        <Compass size={22} />
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-xl font-extrabold">سفير</span>
        <span className="font-en text-[11px] font-semibold tracking-[0.08em] text-cyan-light">SAFEER TRAVEL</span>
      </span>
    </Link>
  );
}
