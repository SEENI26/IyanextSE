import type { Project } from "@/content/projects";

/**
 * Branded cover art for project cards. These are original illustrations,
 * not screenshots; once a real screenshot is added to the project's `image`
 * field the card shows that instead.
 */
export function ProjectCover({ project }: { project: Project }) {
  switch (project.cover) {
    case "gleedesks":
      return <GleeDesksCover />;
    case "nsk":
      return <NskCover />;
    case "almahdi":
      return <AlMahdiCover />;
  }
}

function GleeDesksCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(135deg,#0E2A33_0%,#11454A_55%,#1E7C74_100%)]">
      <div className="absolute top-5 left-5 flex items-center gap-2 text-paper">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="M12 3 3 8l9 5 9-5-9-5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M7 10.5V15c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
        <span className="font-display text-[1.05rem] font-semibold">GleeDesks AI</span>
      </div>
      <p className="absolute bottom-6 left-5 max-w-[8rem] font-display text-[0.95rem] leading-tight font-semibold text-paper">
        Smart school management platform
      </p>
      {/* dashboard mock */}
      <div className="absolute top-10 -right-6 bottom-0 w-[62%] -skew-y-3 rounded-tl-xl border border-white/20 bg-[#F4F8FA] p-3 shadow-2xl">
        <div className="flex gap-2">
          <div className="w-1/5 space-y-1.5 rounded bg-[#0F3940] p-1.5">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-1 rounded bg-white/40" />
            ))}
          </div>
          <div className="flex-1 space-y-2">
            <div className="grid grid-cols-3 gap-1.5">
              {["#05C7B5", "#5B8DEF", "#F08BA6"].map((c) => (
                <div key={c} className="h-7 rounded bg-white p-1 shadow-sm">
                  <div className="h-1 w-3/5 rounded" style={{ background: c }} />
                </div>
              ))}
            </div>
            <div className="flex h-16 items-end gap-1 rounded bg-white p-1.5 shadow-sm">
              {[30, 45, 38, 60, 52, 75, 90].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-[#8B7CF6]" style={{ height: `${h}%`, opacity: 0.5 + i * 0.07 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function NskCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_80%_40%,#3A1630_0%,#14121E_60%,#0B0B14_100%)]">
      <div aria-hidden="true" className="absolute -top-10 right-10 h-[140%] w-16 rotate-[28deg] bg-gradient-to-b from-[#E3343F]/70 to-transparent" />
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <span className="h-6 w-6 rounded-sm bg-[#E3343F] [clip-path:polygon(0_100%,100%_0,100%_35%,35%_100%)]" aria-hidden="true" />
        <span className="font-display text-[0.95rem] leading-none font-semibold text-paper">
          NSK
          <span className="block text-[0.7rem] font-medium text-white/70">Computer Zone</span>
        </span>
      </div>
      <p className="absolute bottom-6 left-5 font-display text-[1.25rem] leading-[1.05] font-semibold text-paper">
        Build your
        <br />
        dream PC
      </p>
      {/* PC tower */}
      <div className="absolute right-6 bottom-4 h-[72%] w-[30%] rounded-md border border-white/15 bg-[#0D0D16] p-2 shadow-[0_0_40px_-6px_#E3343F]">
        <div className="flex h-full flex-col justify-around rounded border border-white/10 bg-[linear-gradient(160deg,#1a1430,#0b0b14)] p-1.5">
          {["#4FD1FF", "#E35BFF", "#4FD1FF"].map((c, i) => (
            <div key={i} className="mx-auto aspect-square w-[62%] rounded-full border-[3px]" style={{ borderColor: c, boxShadow: `0 0 14px ${c}` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function AlMahdiCover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(120deg,#F3F5F2_0%,#E7ECE6_55%,#CFE3C9_100%)]">
      <div aria-hidden="true" className="absolute -top-6 -right-6 h-40 w-56 rotate-[18deg] bg-[#3FA05A]/80" />
      <div className="absolute top-5 left-5 flex items-center gap-2 text-[#14313A]">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
          <path d="m12 2 8.5 5v10L12 22l-8.5-5V7L12 2Z" fill="none" stroke="#2E8B57" strokeWidth="2" />
        </svg>
        <span className="font-display text-[0.9rem] leading-none font-semibold">
          Al Mahdi
          <span className="block text-[0.65rem] font-medium opacity-70">Packing Company</span>
        </span>
      </div>
      <p className="absolute bottom-6 left-5 font-display text-[1.2rem] leading-[1.05] font-semibold text-[#14313A]">
        Reliable
        <br />
        packaging
        <br />
        solutions
      </p>
      {/* boxes */}
      <div className="absolute right-4 bottom-3 flex items-end gap-1">
        <Box w={64} h={52} />
        <div className="flex flex-col items-center gap-1">
          <Box w={58} h={44} />
          <Box w={78} h={60} />
        </div>
      </div>
    </div>
  );
}

function Box({ w, h }: { w: number; h: number }) {
  return (
    <div className="relative rounded-[3px] bg-[linear-gradient(160deg,#D8AE7A,#B88650)] shadow-lg" style={{ width: w, height: h }}>
      <div className="absolute inset-x-0 top-[38%] h-[3px] bg-[#9C6E3E]/60" />
      <div className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#9C6E3E]/40" />
    </div>
  );
}
