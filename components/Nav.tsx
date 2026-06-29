import { RESUME } from "@/lib/data";

const LINKS = [
  ["#work", "Work"],
  ["#architecture", "Architecture"],
  ["#experience", "Experience"],
  ["#expertise", "Expertise"],
];

export function Nav() {
  return (
    <nav className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center px-6 py-[14px]">
      <div className="flex w-full max-w-[1200px] items-center justify-between gap-6 rounded-[14px] border border-white/[.07] bg-[rgba(12,14,18,.62)] py-[10px] pr-[14px] pl-5 backdrop-blur-[16px]">
        <a
          href="#top"
          className="flex items-center gap-[10px] text-[15px] font-semibold tracking-[-.01em]"
        >
          <span className="h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_10px_rgba(79,140,255,.8)]" />
          WM<span className="font-normal text-faint">/ Madamedon</span>
        </a>

        <div className="nav-links flex items-center gap-1 text-[13.5px] text-muted">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
        </div>

        <a
          href={RESUME}
          download
          className="btn-resume flex items-center gap-2 rounded-[9px] bg-accent px-4 py-[9px] text-[13.5px] font-semibold text-[#0a0a0c] transition-colors duration-200 hover:bg-white"
        >
          Résumé ↓
        </a>
      </div>
    </nav>
  );
}
