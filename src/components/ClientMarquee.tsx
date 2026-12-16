import { CLIENT_LOGOS } from '../data/portfolioData';

interface MarqueeRowProps {
  brands: (typeof CLIENT_LOGOS)[number][];
  reverse?: boolean;
}

function MarqueeRow({ brands, reverse = false }: MarqueeRowProps) {
  const doubled = [...brands, ...brands];

  return (
    <div className="group relative overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div
        className={`flex w-max group-hover:[animation-play-state:paused] ${
          reverse
            ? 'animate-[marquee_34s_linear_infinite_reverse]'
            : 'animate-[marquee_34s_linear_infinite]'
        }`}
      >
        {doubled.map((brand, idx) => (
          <div
            key={`${brand.name}-${idx}`}
            title={brand.name}
            className="shrink-0 px-6 sm:px-8 flex items-center justify-center"
          >
            <img
              src={brand.logo}
              alt={brand.name}
              loading="lazy"
              className="h-9 sm:h-11 w-auto max-w-[140px] object-contain opacity-75 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 select-none"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientMarquee() {
  const midpoint = Math.ceil(CLIENT_LOGOS.length / 2);
  const firstRow = CLIENT_LOGOS.slice(0, midpoint);
  const secondRow = CLIENT_LOGOS.slice(midpoint);

  return (
    <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
      {/* Subtle radial top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-48 w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.06),transparent_70%)] blur-2xl"
      />

      <div className="relative w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered two-tone editorial heading */}
        <h2 className="mb-8 text-center font-display text-xl sm:text-3xl font-medium tracking-tight text-[#111111]">
          <span className="text-[#757575]">Trusted across industries.</span>
          <br />
          <span className="font-semibold">Partnered with {CLIENT_LOGOS.length} global leaders.</span>
        </h2>

        {/* Dual opposing gradient edge-masked marquee strips */}
        <div className="border-y border-[#EAEAEA] divide-y divide-[#F2F2F2]">
          <MarqueeRow brands={firstRow} />
          <MarqueeRow brands={secondRow} reverse />
        </div>
      </div>
    </section>
  );
}
