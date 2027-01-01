import { Inline } from "./Inline";

export default function BlogFaq({ items }: { items: { q: string; a: string; id?: string }[] }) {
  return (
    <div className="mt-6 space-y-3">
      {items.map((f, i) => (
        <details key={f.q} name="blog-faq" open={i === 0} className="group rounded-xl border border-hair bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
            <h3 id={f.id} className="scroll-mt-28 text-[1.35rem] leading-snug text-coal">{f.q}</h3>
            <span aria-hidden="true" className="text-xl text-stone group-open:hidden">+</span>
            <span aria-hidden="true" className="hidden text-xl text-stone group-open:inline">−</span>
          </summary>
          <p className="px-5 pb-5 text-[15.5px] leading-relaxed text-coal/80 sm:px-6 sm:pb-6">
            <Inline text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}
