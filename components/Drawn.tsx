/** Flat drawings for the three apps. The same drawing is used on the book cover and in the pocket version. */

/** The interviewer: a polite face with an equaliser for a mouth. */
export const Coach = ({ mood = "", className = "" }: { mood?: "" | "talk" | "think"; className?: string }) => (
  <svg aria-hidden viewBox="0 0 220 232" className={`coach ${className}`} data-mood={mood || undefined}>
    <path d="M22 232C22 188 52 172 84 170H136C168 172 198 188 198 232Z" fill="var(--color-rani)" />
    <path d="M84 170L110 200L136 170L128 160H92Z" fill="var(--color-malai)" /><path d="M110 196L99 208L110 232L121 208Z" fill="var(--color-genda)" />
    <path d="M30 88C30 34 66 12 110 12S190 34 190 88" fill="none" stroke="var(--color-genda)" strokeWidth={13} strokeLinecap="round" />
    <rect x={30} y={30} width={160} height={136} rx={56} fill="var(--color-malai)" />
    <rect x={14} y={72} width={30} height={58} rx={15} fill="var(--color-rani)" /><rect x={176} y={72} width={30} height={58} rx={15} fill="var(--color-rani)" />
    <rect x={52} y={56} width={116} height={84} rx={36} fill="var(--color-jamun)" />
    <g className="coach-eyes" fill="var(--color-malai)"><rect x={78} y={75} width={13} height={21} rx={6.5} /><rect x={129} y={75} width={13} height={21} rx={6.5} /></g>
    <g fill="var(--color-genda)">{[10, 17, 22, 17, 10].map((h, i) => <rect key={i} className="coach-bar" style={{ ["--i" as string]: i }} x={84 + i * 11} y={116 - h / 2} width={7} height={h} rx={3.5} />)}</g>
    <path d="M29 126C30 158 58 160 82 157" fill="none" stroke="var(--color-jamun)" strokeWidth={6} strokeLinecap="round" /><circle cx={86} cy={156} r={9} fill="var(--color-genda)" />
  </svg>
);

const PIN = "M0 0C-5 -13 -21 -22 -21 -40A21 21 0 1 1 21 -40C21 -22 5 -13 0 0Z";
export const Pin = ({ color = "var(--color-rani)", mark = 0 }: { color?: string; mark?: number }) => (
  <svg aria-hidden viewBox="-26 -66 52 70"><path d={PIN} fill={color} /><circle cy={-40} r={13} fill="var(--color-malai)" /><g transform="translate(0 -40)" fill="none" stroke="var(--color-jamun)" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
    {mark === 0 ? <path d="M-3.4 -7V-2M-6 -7V-3.6Q-6 -1.6 -3.4 -1.6T-.8 -3.6V-7M-3.4 -1.6V7M4.6 7V-7Q1.6 -4 1.6 .6H4.6" /> : mark === 1 ? <path d="M-7.4 6V-5.4M-7.4 2.6H7.4V6M7.4 2.6V-.4Q7.4 -2.6 5 -2.6H-1.6V2.6M-4.6 -1.6V-1.5" /> : <path d="M-7.4 6H7.4M-5.6 6V-1.4M0 6V-1.4M5.6 6V-1.4M-7.6 -1.6L0 -7.2L7.6 -1.6Z" />}
  </g></svg>
);

/** A small town with a lake in the middle of it, as Hyderabad has. */
export const Town = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 900 560" preserveAspectRatio="xMidYMid slice" className={className}>
    <rect width={900} height={560} fill="#fff8ec" />
    <path d="M0 380C90 350 150 420 250 400S330 560 300 560H0Z" fill="#dcedb9" /><path d="M690 0H900V170C850 210 780 190 740 140S700 40 690 0Z" fill="#dcedb9" /><path d="M640 420C700 400 780 430 790 480S720 560 660 560H600C590 500 600 440 640 420Z" fill="#dcedb9" />
    <path d="M470 90C560 60 650 110 668 190S640 330 560 330S430 290 420 210S420 110 470 90Z" fill="var(--color-lilac)" /><path d="M505 150Q525 140 545 150T585 150M470 220Q490 210 510 220T550 220M540 272Q560 262 580 272T620 272" fill="none" stroke="#fff8ec" strokeWidth={6} strokeLinecap="round" />
    <g fill="none" stroke="#fff" strokeWidth={30} strokeLinecap="round"><path d="M-20 250C120 230 260 250 400 250" /><path d="M250 -20C270 120 240 260 260 580" /><path d="M-20 90C140 120 300 80 440 60S640 40 720 200S800 420 920 440" /><path d="M260 400C420 370 560 390 700 370S860 330 920 300" /><path d="M430 580C440 500 420 440 400 250" /></g>
    <g fill="none" stroke="#f3dfc3" strokeWidth={3} strokeDasharray="14 16"><path d="M-20 250C120 230 260 250 400 250" /><path d="M250 -20C270 120 240 260 260 580" /><path d="M-20 90C140 120 300 80 440 60S640 40 720 200S800 420 920 440" /><path d="M260 400C420 370 560 390 700 370S860 330 920 300" /><path d="M430 580C440 500 420 440 400 250" /></g>
    <g fill="#f6e3c8">{[[40, 140, 70, 60], [130, 150, 80, 50], [40, 290, 90, 50], [150, 290, 60, 60], [300, 130, 70, 80], [300, 290, 60, 60], [310, 440, 70, 60], [470, 430, 90, 60], [760, 230, 80, 60], [800, 480, 70, 50], [60, 20, 80, 40], [320, 10, 90, 30]].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} rx={10} />)}</g>
    <g fill="#a9cf6a">{[[70, 460], [120, 500], [180, 470], [760, 60], [820, 110], [700, 470], [740, 510]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={15} />)}</g>
  </svg>
);

/** Marks on the book spines, one for each project. */
const MARK: Record<string, React.ReactNode> = {
  "upsc-radio": <g>{[8, 17, 24, 14, 20].map((h, i) => <rect key={i} x={3 + i * 7.6} y={20 - h / 2} width={4.4} height={h} rx={2.2} />)}</g>,
  "altus-clinic": <path d="M15 6h10v9h9v10h-9v9H15v-9H6V15h9z" />,
  "svs-medical-institutions": <path d="M4 34h32v-4H4zM7 17h5v11H7zM17.500 17h5v11h-5zM28 17h5v11h-5zM3 15L20 5l17 10z" />,
  "fit-nation-gym": <path d="M2 16h4v8H2zM7.500 10h6v20h-6zM15 17.500h10v5H15zM26.500 10h6v20h-6zM34 16h4v8h-4z" />,
  prepwise: <path d="M7 6h26a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H19l-9 7v-7H7a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z" />,
  "travel-advisor": <path fillRule="evenodd" d="M20 38C17 30 7 25 7 15a13 13 0 1 1 26 0c0 10-10 15-13 23zM20 9.500a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11z" />,
  finsight: <path fillRule="evenodd" d="M17 3a14 14 0 0 1 11.200 22.400l9 9-3.800 3.800-9-9A14 14 0 1 1 17 3zm0 5.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z" />,
};
export const Mark = ({ of }: { of: string }) => <svg aria-hidden viewBox="0 0 40 40" fill="currentColor">{MARK[of]}</svg>;
