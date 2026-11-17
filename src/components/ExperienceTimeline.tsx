import Reveal from "./Reveal";

export type Role = {
  period: string;
  title: string;
  company: string;
  current?: boolean;
  tags: string[];
  bullets: string[];
};

type Props = {
  roles: Role[];
};

export default function ExperienceTimeline({ roles }: Props) {
  return (
    <section className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line transform md:-translate-x-1/2 z-0" />

      <div className="space-y-24 relative z-10">
        {roles.map((role, idx) => {
          const isLeftSide = idx % 2 === 0;
          const NodeDot = (
            <div
              className={`absolute left-4 md:left-1/2 transform -translate-x-1/2 mt-8 md:mt-0 rounded-full transition-transform duration-300 group-hover:scale-125 shadow-[0_0_0_4px_#fcf9f4] ${
                role.current
                  ? "w-4 h-4 bg-surface-container border-2 border-primary"
                  : "w-3 h-3 bg-outline group-hover:bg-primary"
              }`}
            />
          );

          const TextBlock = (
            <div
              className={`pl-12 md:pl-0 pt-6 md:pt-0 ${
                isLeftSide
                  ? "md:text-right md:pr-12"
                  : "md:order-2 md:pl-12"
              }`}
            >
              <div className="text-label-caps font-bold tracking-[0.1em] text-secondary mb-2 uppercase">
                {role.period}
              </div>
              <h2 className="font-serif text-h2 text-primary leading-tight mb-2">
                {role.title}
              </h2>
              <h3 className="font-serif text-h3 text-on-surface-variant opacity-80 mb-6">
                {role.company}
              </h3>
              <div
                className={`flex flex-wrap gap-2 mb-6 ${
                  isLeftSide ? "md:justify-end" : ""
                }`}
              >
                {role.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded bg-gold/15 text-primary text-label-caps font-bold tracking-[0.1em] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );

          const BulletBlock = (
            <div
              className={`pl-12 md:pl-12 ${
                isLeftSide ? "" : "md:order-1 md:text-right md:pr-12"
              }`}
            >
              <div className="bg-surface-container-low p-8 border border-outline-variant/30 rounded shadow-[inset_0_2px_10px_rgba(74,55,40,0.02)]">
                <ul className="space-y-4 text-body-md text-on-surface-variant">
                  {role.bullets.map((bullet, i) => (
                    <li
                      key={i}
                      className={`flex items-start ${
                        isLeftSide ? "" : "md:flex-row-reverse"
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-secondary text-[20px] mt-1 shrink-0 ${
                          isLeftSide ? "mr-3" : "mr-3 md:mr-0 md:ml-3"
                        }`}
                      >
                        commit
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );

          return (
            <Reveal key={`${role.title}-${role.period}`}>
              <article className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center relative group">
                {NodeDot}
                {TextBlock}
                {BulletBlock}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
