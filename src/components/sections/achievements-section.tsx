import { AnimatedReveal } from "@/components/effects/animated-reveal";

interface AchievementGroup {
  title: string;
  items: string[];
}

const achievementGroups: AchievementGroup[] = [
  {
    title: "Awards",
    items: ["[PLACEHOLDER] Add verified award and year"],
  },
  {
    title: "Competitions",
    items: ["[PLACEHOLDER] Add verified competition participation and result"],
  },
  {
    title: "Hackathons",
    items: ["[PLACEHOLDER] Add verified hackathon work and outcomes"],
  },
  {
    title: "Leadership",
    items: ["[PLACEHOLDER] Add verified leadership activities"],
  },
  {
    title: "Speaking",
    items: ["[PLACEHOLDER] Add verified talks, sessions, or presentations"],
  },
  {
    title: "Club Activities",
    items: ["[PLACEHOLDER] Add verified engineering club involvement"],
  },
];

export function AchievementsSection() {
  return (
    <section id="achievements" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal as="div" staggerChildren={0.06} className="space-y-10 sm:space-y-12">
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">ACHIEVEMENTS</p>
            <h2 className="font-heading text-[clamp(2.2rem,3.9vw,4rem)] font-semibold leading-[0.97] tracking-[-0.05em] text-white">
              Recognition, Contribution, and Community Impact
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Structured space for validated accomplishments across academic and engineering communities.
            </p>
          </AnimatedReveal>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {achievementGroups.map((group) => (
              <AnimatedReveal key={group.title} as="article" hoverLift className="surface-panel rounded-[1.5rem] p-5 sm:p-6">
                <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-white">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-sm leading-6 text-white/76">
                      {item}
                    </li>
                  ))}
                </ul>
              </AnimatedReveal>
            ))}
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}
