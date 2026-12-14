"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  CalendarX2,
  Clock,
  ShieldCheck,
  Users,
} from "lucide-react";

const NEXT_STEPS = [
  {
    icon: ShieldCheck,
    title: "Applications Under Review",
    description:
      "All submitted registrations are being reviewed and verified by the SDP National Secretariat.",
    iconWrap: "bg-sdp-primary/10 text-sdp-primary ring-sdp-primary/20",
  },
  {
    icon: Clock,
    title: "Already Applied?",
    description:
      "If you submitted before the deadline, no further action is needed. Watch for official party updates.",
    iconWrap: "bg-sdp-accent/10 text-sdp-accent ring-sdp-accent/20",
  },
  {
    icon: Users,
    title: "Member Services Open",
    description:
      "Standard SDP membership enrollment and membership verification remain available on the portal.",
    iconWrap: "bg-neutral-900/[0.06] text-neutral-700 ring-neutral-900/10",
  },
] as const;

export function AgentRegistrationClosed() {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-[#fafaf9] px-4 py-10 sm:px-6 sm:py-16">
      {/* Subtle branded ambient glow & dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-28 -top-28 h-[28rem] w-[28rem] rounded-full bg-sdp-primary/[0.12] blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[30rem] w-[30rem] rounded-full bg-sdp-accent/[0.11] blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(23, 23, 23, 0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-2xl">
        <motion.div {...fadeUp(0)} className="mb-5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Back to homepage
          </Link>
        </motion.div>

        <motion.section
          {...fadeUp(0.06)}
          aria-labelledby="agent-closed-heading"
          className="overflow-hidden rounded-3xl border border-neutral-200/90 bg-white/95 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.14)] backdrop-blur-sm"
        >
          {/* Official SDP signature ribbon */}
          <div
            aria-hidden
            className="h-2 w-full bg-gradient-to-r from-sdp-primary via-[#f4a235] to-sdp-accent"
          />

          <div className="px-6 py-9 sm:px-12 sm:py-12">
            {/* Emblem & Status Pill */}
            <motion.div
              {...fadeUp(0.12)}
              className="flex flex-col items-center text-center"
            >
              <div className="relative mb-6">
                <div
                  aria-hidden
                  className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-sdp-primary/20 via-transparent to-sdp-accent/20 blur-md"
                />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-neutral-200/80 bg-white p-2.5 shadow-sm ring-4 ring-neutral-50">
                  <Image
                    src="/sdplogo.jpg"
                    alt="Social Democratic Party emblem"
                    width={80}
                    height={80}
                    className="h-auto w-full rounded-lg object-contain"
                    priority
                  />
                  <span
                    aria-hidden
                    className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-white shadow-md"
                  >
                    <CalendarX2 className="h-4 w-4 text-sdp-primary" />
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-sdp-primary/25 bg-sdp-primary/[0.08] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#b45309]">
                <span
                  aria-hidden
                  className="h-2 w-2 rounded-full bg-sdp-primary"
                />
                Official Notice · Registration Closed
              </span>

              <h1
                id="agent-closed-heading"
                className="mt-5 max-w-lg text-balance text-2xl font-bold tracking-tight text-neutral-900 sm:text-4xl sm:leading-[1.15]"
              >
                Agent Registration Is Now Closed
              </h1>

              <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-neutral-600 sm:text-base sm:leading-relaxed">
                Thank you for your interest and commitment to serving the Social
                Democratic Party. The election agent registration window has
                officially come to an end, and new applications are no longer
                being accepted.
              </p>
            </motion.div>

            {/* Decorative hairline divider */}
            <div className="my-8 flex items-center gap-3" aria-hidden>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-200 to-neutral-200" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                What Happens Next
              </span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent via-neutral-200 to-neutral-200" />
            </div>

            {/* Info cards */}
            <motion.div
              {...fadeUp(0.2)}
              className="grid grid-cols-1 gap-3.5 sm:grid-cols-3"
            >
              {NEXT_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="group rounded-2xl border border-neutral-200/80 bg-neutral-50/70 p-4 transition-colors hover:border-neutral-300/90 hover:bg-white"
                  >
                    <div
                      className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${item.iconWrap}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </div>
                    <h2 className="text-sm font-semibold text-neutral-900">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Institutional Footer Strip */}
          <div className="flex flex-col items-center justify-between gap-2 border-t border-neutral-100 bg-neutral-50/80 px-6 py-4 text-center text-xs text-neutral-500 sm:flex-row sm:px-12 sm:text-left">
            <span className="font-medium text-neutral-700">
              Social Democratic Party (SDP)
            </span>
            <span>National Secretariat · Election Agent Portal</span>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
