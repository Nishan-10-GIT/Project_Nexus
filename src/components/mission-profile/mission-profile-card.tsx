import { AnimatedReveal } from "@/components/effects/animated-reveal";

const specializationItems = [
  "Embedded Systems",
  "RF Engineering",
  "IoT",
  "PCB Design",
  "Power Electronics",
  "Edge AI",
];

export function MissionProfileCard() {
  return (
    <AnimatedReveal
      as="article"
      hoverLift
      className="surface-panel rounded-[1.75rem] p-6 sm:p-7"
    >
      <div className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Name</p>
            <p className="font-heading text-2xl font-semibold tracking-[-0.04em] text-white">Nishanth</p>
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Role</p>
            <p className="text-[1rem] leading-7 text-white/82">Electrical &amp; Electronics Engineering Student</p>
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Current Status</p>
            <p className="text-[1rem] leading-7 text-white/82">Building intelligent embedded systems.</p>
          </div>

          <div className="space-y-1.5">
            <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Location</p>
            <p className="text-[1rem] leading-7 text-white/82">India</p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.34em] text-secondary/80">Specialization</p>
          <div className="flex flex-wrap gap-2.5">
            {specializationItems.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[0.82rem] text-white/82"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </AnimatedReveal>
  );
}