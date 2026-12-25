import type { ReactNode } from "react";
import {
  Search, MapPin, Megaphone, Gift, ClipboardCheck, Target, Users, Database, Rocket, Briefcase, BadgeDollarSign,
  Tags, Webhook, BarChart3, PhoneCall, Eye, LineChart, Zap, MessageCircle, FlaskConical, Repeat, Layers,
} from "lucide-react";

const ICONS = {
  search: Search, map: MapPin, megaphone: Megaphone, gift: Gift, form: ClipboardCheck, target: Target, users: Users,
  crm: Database, rocket: Rocket, briefcase: Briefcase, deal: BadgeDollarSign, tag: Tags, api: Webhook, chart: BarChart3,
  phone: PhoneCall, eye: Eye, line: LineChart, zap: Zap, chat: MessageCircle, test: FlaskConical, repeat: Repeat, layers: Layers,
};
export type IconKey = keyof typeof ICONS;

const TONES = [
  "from-[#dc4441] to-[#f29a6b]",
  "from-[#3b82c4] to-[#8fc1ea]",
  "from-[#2b2423] to-[#6b5b58]",
  "from-[#1f9d6b] to-[#7fd3ad]",
];

export default function FeatureCard({
  icon,
  i = 0,
  eyebrow,
  title,
  desc,
  visual,
}: {
  icon: IconKey;
  i?: number;
  eyebrow?: string;
  title: string;
  desc: string;
  visual?: ReactNode;
}) {
  const Icon = ICONS[icon];
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl border border-hair bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-coal/30 hover:shadow-[0_18px_40px_-24px_rgba(43,36,35,0.45)]">
      <span aria-hidden className="pointer-events-none absolute -right-2 -top-6 font-display text-[7rem] leading-none text-paper-2 transition-colors group-hover:text-[#fbe3e2]">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span className={`relative grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${TONES[i % TONES.length]} text-white shadow-md`}>
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      {eyebrow && <p className="relative mt-4 text-[10px] uppercase tracking-wider text-rust">{eyebrow}</p>}
      <h3 className={`relative ${eyebrow ? "mt-1.5" : "mt-4"} text-2xl leading-snug text-coal`}>{title}</h3>
      <p className="relative mt-2 text-[13px] leading-relaxed text-stone">{desc}</p>
      {visual && <div className="relative mt-5">{visual}</div>}
    </div>
  );
}
