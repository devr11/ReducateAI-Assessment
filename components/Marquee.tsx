import { keywords, partners } from "@/lib/data";

export default function Marquee() {
  const partnerLoop = [...partners, ...partners, ...partners];
  const keywordLoop = [...keywords, ...keywords, ...keywords];

  return (
    <section className="bg-primary py-7 text-white">
      <div className="pause-marquee overflow-hidden">
        <div className="flex min-w-max animate-marquee gap-5">
          {partnerLoop.map((item, index) => (
            <span key={`${item}-${index}`} className="rounded-full border border-white/10 bg-white/8 px-8 py-3 font-display text-lg font-bold uppercase tracking-[0.16em] text-white/86">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="pause-marquee mt-4 overflow-hidden">
        <div className="flex min-w-max animate-marqueeReverse items-center gap-5">
          {keywordLoop.map((item, index) => (
            <div key={`${item}-${index}`} className="flex items-center gap-5">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">{item}</span>
              <span className="text-accent">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
