// Three phone-framed real ads with two floating proof cards (dog + D2C heroes).

export type Phone = { label: string; video?: string; image: string };
export type Proof = { kicker: string; big: string; small: string; dark?: boolean };

export default function PhoneCollage({ phones, proofs, note, tint = "from-[#fde2e1] via-[#f6f3f0] to-[#dfeaf6]" }: { phones: Phone[]; proofs: [Proof, Proof]; note: string; tint?: string }) {
  const tilt = ["-rotate-6 translate-y-4", "z-10 scale-110", "rotate-6 translate-y-4"];
  return (
    <div className="relative mx-auto mt-12 max-w-4xl">
      <div className={`absolute inset-x-10 top-10 bottom-0 rounded-[2rem] bg-gradient-to-br ${tint}`} />
      <div className="relative flex items-end justify-center gap-3 px-2 pt-4 sm:gap-6">
        {phones.map((x, i) => (
          <div key={x.label} className={`w-[28%] max-w-[200px] overflow-hidden rounded-[1.4rem] border-[5px] border-coal bg-coal shadow-[0_25px_50px_-20px_rgba(43,36,35,0.6)] ${tilt[i]}`}>
            {x.video ? (
              <video src={x.video} poster={x.image} muted loop playsInline autoPlay className="aspect-[9/16] w-full object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={x.image} alt={x.label} className="aspect-[9/16] w-full object-cover" />
            )}
            <p className="bg-coal py-1 text-center text-[9px] uppercase tracking-wider text-white/70">{x.label}</p>
          </div>
        ))}
      </div>
      {proofs.map((p, i) => (
        <div
          key={p.big}
          className={`animate-float absolute z-20 hidden rounded-xl p-3 text-left shadow-xl sm:block ${i === 0 ? "-left-1 top-16" : "-right-1 bottom-20"} ${p.dark ? "bg-coal text-white" : "bg-white"}`}
          style={i === 1 ? { animationDelay: "1.5s" } : undefined}
        >
          <p className={`text-[10px] uppercase tracking-wider ${p.dark ? "text-white/60" : "text-stone"}`}>{p.kicker}</p>
          <p className={`font-display text-2xl ${p.dark ? "" : "text-rust"}`}>{p.big}</p>
          <p className={`text-[11px] ${p.dark ? "text-white/60" : "text-stone"}`}>{p.small}</p>
        </div>
      ))}
      <div className="relative mt-6 flex justify-center sm:hidden">
        <span className="rounded-full bg-white px-3 py-1.5 text-[11px] text-coal shadow">{proofs[0].big} · {proofs[0].small}</span>
      </div>
      <p className="relative mt-4 text-center text-[11px] text-stone">{note}</p>
    </div>
  );
}
