"use client";

import type { ReactNode } from "react";
import type { ComponentProps } from "react";
import { m, type TargetAndTransition, type Transition, type Variants } from "framer-motion";
import { useHydratedMotion } from "@/hooks/use-hydrated-motion";

type MotionTag = "div" | "section" | "header" | "article" | "p" | "span" | "h1" | "h2" | "h3";

type MotionElementMap = Record<MotionTag, typeof m.div>;

const motionElements: MotionElementMap = {
  div: m.div,
  section: m.section,
  header: m.header,
  article: m.article,
  p: m.p,
  span: m.span,
  h1: m.h1,
  h2: m.h2,
  h3: m.h3,
};

const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16, filter: "blur(8px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

interface AnimatedRevealProps {
  as?: MotionTag;
  children: ReactNode;
  className?: string;
  staggerChildren?: number;
  delayChildren?: number;
  animate?: TargetAndTransition | string;
  transition?: Transition;
  hoverLift?: boolean;
  hoverLiftAmount?: number;
  trigger?: "mount" | "inView";
  viewport?: ComponentProps<typeof m.div>["viewport"];
  once?: boolean;
  amount?: number;
}

export function AnimatedReveal({
  as = "div",
  children,
  className,
  staggerChildren,
  delayChildren = 0,
  animate,
  transition,
  hoverLift = false,
  hoverLiftAmount = 5,
  trigger = "mount",
  viewport,
  once = true,
  amount,
}: AnimatedRevealProps) {
  const MotionElement = motionElements[as];
  const { hasHydrated, shouldReduceMotion } = useHydratedMotion();
  const canAnimate = hasHydrated && !shouldReduceMotion;

  const variants: Variants =
    staggerChildren !== undefined
      ? {
          hidden: {},
          visible: {
            transition: {
              staggerChildren,
              delayChildren,
            },
          },
        }
      : revealVariants;

  const resolvedAnimate = animate ?? "visible";

  return (
    <MotionElement
      initial={false}
      animate={trigger === "mount" ? (canAnimate ? resolvedAnimate : false) : undefined}
      whileInView={trigger === "inView" && canAnimate ? (resolvedAnimate as TargetAndTransition | string) : undefined}
      viewport={trigger === "inView" ? viewport ?? { once, amount } : undefined}
      variants={variants}
      transition={transition}
      whileHover={hoverLift && canAnimate ? { y: -hoverLiftAmount } : undefined}
      className={className}
    >
      {children}
    </MotionElement>
  );
}