import { CLIENT_LOGOS } from '../data/portfolioData';

export function ClientMarquee() {
  const doubled = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
      {/* Subtle radial top highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-48 w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.06),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered two-tone editorial heading */}
        <h2 className="mb-8 text-center font-display text-xl sm:text-3xl font-medium tracking-tight text-[#111111]">
          <span className="text-[#757575]">Trusted across industries.</span>
          <br />
          <span className="font-semibold">Partnered with {CLIENT_LOGOS.length} global leaders.</span>
        </h2>

        {/* Gradient edge-masked marquee strip */}
        <div className="group relative overflow-hidden border-y border-[#EAEAEA] py-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-[marquee_42s_linear_infinite] group-hover:[animation-play-state:paused]">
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
      </div>
    </section>
  );
}
