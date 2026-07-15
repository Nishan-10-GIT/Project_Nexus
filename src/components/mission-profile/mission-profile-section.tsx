import { AnimatedReveal } from "@/components/effects/animated-reveal";
import { CurrentMission } from "@/components/mission-profile/current-mission";
import { FocusAreaGrid } from "@/components/mission-profile/focus-area-grid";
import { MissionProfileCard } from "@/components/mission-profile/mission-profile-card";

export function MissionProfileSection() {
  return (
    <section id="mission-profile" className="relative z-10 px-6 py-24 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-[1200px]">
        <AnimatedReveal
          as="div"
          staggerChildren={0.08}
          className="space-y-10 sm:space-y-12"
        >
          <AnimatedReveal as="header" className="max-w-3xl space-y-4">
            <p className="font-mono text-[0.7rem] uppercase tracking-[0.42em] text-secondary/90">MISSION PROFILE</p>
            <h2 className="max-w-2xl font-heading text-[clamp(2.4rem,4vw,4.5rem)] font-semibold leading-[0.96] tracking-[-0.05em] text-white">
              Engineering Beyond the Circuit
            </h2>
            <p className="max-w-2xl text-[1rem] leading-8 text-secondary sm:text-[1.05rem] sm:leading-9">
              Building reliable systems by combining electronics, embedded software, RF communication, power electronics,
              and intelligent automation.
            </p>
          </AnimatedReveal>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
            <div className="flex flex-col gap-6 lg:gap-7">
              <MissionProfileCard />
              <CurrentMission
                title="Current Mission"
                body="Designing intelligent embedded systems that combine AI, wireless communication, real-time monitoring, efficient power electronics, and modern PCB design to solve practical engineering problems."
              />
            </div>

            <div className="flex flex-col gap-6 lg:gap-7">
              <FocusAreaGrid />
              <CurrentMission
                title="Engineering Philosophy"
                body="I enjoy building systems where hardware and software work together seamlessly. My focus is not only making things function, but making them reliable, scalable, and engineered with purpose."
              />
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
}