"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FEATURED_LEAD, FEATURED_STACK, FLOW, FLOW_OUTCOMES, PROJECTS } from "@/lib/data";
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus, RotateCcw, X } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE = [0.2, 0.65, 0.3, 1] as const;
const STEP = 0.38; // seconds between flow steps

export const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12, margin: "0px 0px -40px 0px" },
  transition: { duration: 0.7, ease: EASE },
};

export default function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [featured, ...rest] = PROJECTS;

  return (
    <>
      <motion.div {...reveal}>
        <Card className="grid items-start gap-[clamp(32px,5vw,72px)] rounded-[10px] p-[clamp(24px,4vw,48px)] shadow-none lg:grid-cols-[6fr_5fr]">
          <div>
            <p className="mb-2.5 text-sm text-faint">{featured.meta}</p>
            <h3 className="mb-4 text-[clamp(26px,2.8vw,36px)] leading-[1.12] font-bold tracking-[-0.02em]">
              <a className="link inline-flex items-center gap-1 py-1.5" href={featured.url} target="_blank" rel="noopener">
                {featured.name}
                <ArrowUpRight className="size-[0.7em] text-faint" aria-hidden />
              </a>
            </h3>
            <p className="mb-5 text-lg text-muted-foreground">{FEATURED_LEAD}</p>
            <p className="font-mono text-[13px] leading-[1.7] text-faint">{FEATURED_STACK}</p>
            <Button variant="outline" className="mt-6 h-11 px-[18px] text-[15px] font-semibold" aria-haspopup="dialog" onClick={() => setOpenIndex(0)}>
              What I built
            </Button>
          </div>
          <FlowDiagram />
        </Card>
      </motion.div>

      <ol aria-label="More projects" className="mt-[clamp(32px,4vw,48px)] border-t-2 border-foreground">
        {rest.map((p, i) => (
          <li key={p.id} className="border-b">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(i + 1)}
              className="group -mx-4 grid w-[calc(100%+32px)] cursor-pointer grid-cols-[minmax(0,1fr)_44px] items-center gap-x-[clamp(24px,4vw,48px)] gap-y-1.5 rounded-lg px-4 py-[22px] text-left transition-colors duration-200 hover:bg-card active:bg-muted lg:grid-cols-[4fr_6fr_44px]"
            >
              <span>
                <span className="block text-xl leading-[1.3] font-semibold tracking-[-0.01em]">{p.name}</span>
                <span className="mt-0.5 block text-sm text-faint">{p.meta}</span>
              </span>
              <span className="col-start-1 row-start-2 text-muted-foreground lg:col-start-auto lg:row-start-auto">{p.desc}</span>
              <span className="col-start-2 row-span-2 row-start-1 grid size-11 place-items-center rounded-full border border-edge transition-colors duration-200 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background lg:col-start-auto lg:row-span-1 lg:row-start-auto">
                <Plus className="size-4" aria-hidden />
                <span className="sr-only">Details</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <ProjectDialog index={openIndex} onIndexChange={setOpenIndex} />
    </>
  );
}

/** CAworks document flow: steps light up one by one when scrolled into view, with a replay button. */
function FlowDiagram() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setRun(1), 350);
    return () => clearTimeout(t);
  }, [inView]);

  const show = run > 0;
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 6 },
    animate: show ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.45, ease: EASE, delay },
  });

  return (
    <figure ref={ref} aria-labelledby="flow-cap" className="m-0 rounded-lg bg-muted p-[clamp(20px,3vw,32px)]">
      <div className="mb-[18px] flex items-center justify-between gap-3">
        <p id="flow-cap" className="text-sm text-muted-foreground">
          How a client document moves through CAworks
        </p>
        <Button variant="outline" className="h-11 px-3.5 motion-reduce:hidden" onClick={() => setRun((r) => r + 1)}>
          <RotateCcw aria-hidden />
          Replay
        </Button>
      </div>

      {/* Re-keying on replay remounts the steps so they animate from the start again. */}
      <div key={run}>
        <ol>
          {FLOW.map((step, s) => {
            const last = s === FLOW.length - 1;
            return (
              <li key={step.title} className="relative pb-6 pl-[34px] last:pb-0">
                <motion.span
                  {...fade(s * STEP)}
                  className={`absolute top-1 left-0 size-3.5 rounded-full border-2 ${last ? "border-brand bg-brand" : "border-foreground bg-muted"}`}
                />
                {!last && (
                  <motion.span
                    initial={{ scaleY: 0 }}
                    animate={show ? { scaleY: 1 } : undefined}
                    transition={{ duration: STEP, ease: "linear", delay: s * STEP + 0.2 }}
                    className="absolute top-[21px] bottom-0.5 left-1.5 w-0.5 origin-top bg-foreground/30"
                  />
                )}
                <motion.div {...fade(s * STEP)}>
                  <strong className="block font-semibold">{step.title}</strong>
                  <span className="text-[15px] text-muted-foreground">{step.desc}</span>
                </motion.div>
              </li>
            );
          })}
        </ol>
        <ul aria-label="Outcomes" className="mt-5 flex flex-wrap gap-2 md:ml-[34px]">
          {FLOW_OUTCOMES.map((o, i) => (
            <motion.li key={o} {...fade(1.7 + i * 0.12)} className="rounded-md border bg-card px-2.5 py-1.5 text-sm text-muted-foreground">
              {o}
            </motion.li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

function ProjectDialog({ index, onIndexChange }: { index: number | null; onIndexChange: (i: number | null) => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  // Keep the last project rendered while the close animation runs.
  const [shown, setShown] = useState(0);
  if (index !== null && index !== shown) setShown(index);

  const p = PROJECTS[shown];
  const prev = PROJECTS[shown - 1];
  const next = PROJECTS[shown + 1];

  useEffect(() => {
    scrollRef.current?.querySelector("[data-slot=scroll-area-viewport]")?.scrollTo(0, 0);
  }, [shown]);

  return (
    <Dialog open={index !== null} onOpenChange={(o) => !o && onIndexChange(null)}>
      <DialogContent
        showCloseButton={false}
        className="block gap-0 overflow-hidden rounded-xl p-0 shadow-[0_24px_64px_rgb(0_0_0/0.22)] data-[state=closed]:slide-out-to-bottom-4 data-[state=closed]:zoom-out-100 data-[state=open]:slide-in-from-bottom-4 data-[state=open]:zoom-in-100 max-md:top-0 max-md:left-0 max-md:h-dvh max-md:max-w-none max-md:translate-x-0 max-md:translate-y-0 max-md:rounded-none max-md:border-0 md:w-[min(1000px,calc(100%-64px))] md:max-w-none"
      >
        <DialogClose asChild>
          <Button variant="outline" size="icon" className="absolute top-3.5 right-3.5 z-10 size-11 rounded-full bg-background" aria-label="Close project details">
            <X aria-hidden />
          </Button>
        </DialogClose>

        <ScrollArea
          ref={scrollRef}
          className="[&_[data-slot=scroll-area-scrollbar]]:py-3 [&_[data-slot=scroll-area-viewport]]:overscroll-contain max-md:[&_[data-slot=scroll-area-viewport]]:h-dvh md:[&_[data-slot=scroll-area-viewport]]:max-h-[min(88vh,920px)]"
        >
          <div className="px-[clamp(24px,5vw,52px)] pt-[clamp(28px,4vw,44px)] pb-2">
            <p className="mb-2 pr-14 text-sm text-faint">{p.meta}</p>
            <DialogTitle className="pr-10 text-[clamp(28px,3.4vw,40px)] leading-[1.08] font-bold tracking-[-0.025em]">{p.name}</DialogTitle>
            <DialogDescription className="mt-[18px] max-w-[62ch] text-lg text-muted-foreground">{p.summary}</DialogDescription>

            <h4 className="mt-8 mb-3 border-t pt-6 text-[15px] font-semibold">{p.pointsLabel}</h4>
            <ul className="grid gap-3">
              {p.points.map((pt) => (
                <li key={pt} className="relative pl-5 text-muted-foreground before:absolute before:top-[0.75em] before:left-0 before:h-[1.5px] before:w-2 before:bg-faint">
                  {pt}
                </li>
              ))}
            </ul>

            {p.stack && (
              <>
                <h4 className="mt-8 mb-3 border-t pt-6 text-[15px] font-semibold">Stack</h4>
                <ToolList tools={p.stack} />
              </>
            )}

            {p.url && (
              <Button asChild className="mt-7 h-12 px-[22px] text-base font-semibold">
                <a href={p.url} target="_blank" rel="noopener">
                  {p.urlLabel}
                  <ArrowUpRight aria-hidden />
                </a>
              </Button>
            )}
          </div>

          <div className="mt-7 flex justify-between gap-3 border-t px-[clamp(24px,5vw,52px)] pt-5 pb-7">
            {prev && (
              <Button variant="outline" className="h-auto min-h-[52px] flex-col items-start gap-0 px-3.5 py-1.5 text-[15px] font-semibold" onClick={() => onIndexChange(shown - 1)}>
                <span className="flex items-center gap-1">
                  <ChevronLeft className="-ml-1" aria-hidden />
                  Previous
                </span>
                <span className="text-[13px] font-normal text-faint">{prev.name}</span>
              </Button>
            )}
            {next && (
              <Button variant="outline" className="ml-auto h-auto min-h-[52px] flex-col items-end gap-0 px-3.5 py-1.5 text-[15px] font-semibold" onClick={() => onIndexChange(shown + 1)}>
                <span className="flex items-center gap-1">
                  Next
                  <ChevronRight className="-mr-1" aria-hidden />
                </span>
                <span className="text-[13px] font-normal text-faint">{next.name}</span>
              </Button>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

/** Plain-text tool list: bold ink for core tools, softer grey for the rest. */
export function ToolList({ tools, core = [] }: { tools: string[]; core?: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1">
      {[...core, ...tools].map((t, i) => (
        <li key={t} className={i < core.length ? "text-[15px] font-semibold text-foreground" : "text-[15px] text-muted-foreground"}>
          {t}
        </li>
      ))}
    </ul>
  );
}
