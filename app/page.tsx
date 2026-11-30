"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EMAIL, FACTS, GITHUB, JOBS, LINKEDIN, NAV, STACK } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ArrowUpRight, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { MotionConfig, motion } from "framer-motion";
import { useTheme } from "next-themes";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Projects, { reveal, ToolList } from "./projects";

const EASE = [0.2, 0.65, 0.3, 1] as const;

/** Hero entrance: each block fades up in sequence. */
const heroIn = (d: number, from: { y?: number; scale?: number } = { y: 14 }) => ({
  initial: { opacity: 0, ...from },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, ease: EASE, delay: d * 0.09 },
});

const ext = { target: "_blank", rel: "noopener" } as const;

export default function Home() {
  const { resolvedTheme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const storyRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Story spine: one line runs through every section dot and fills, node to node, as you scroll.
  useEffect(() => {
    const story = storyRef.current!;
    const spine = spineRef.current!;
    const fill = fillRef.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = Array.from(story.querySelectorAll<HTMLElement>("[data-dot]"));
    let ticking = false;

    const update = () => {
      ticking = false;
      setScrolled(window.scrollY > 8);
      const top = story.getBoundingClientRect().top;
      const marker = window.innerHeight * 0.55;
      let first: number | null = null;
      let last = 0;
      let reachedY = 0;
      for (const dot of dots) {
        const b = dot.getBoundingClientRect();
        const y = b.top + b.height / 2 - top;
        const reached = reduce || y + top < marker;
        dot.dataset.reached = String(reached);
        first ??= y;
        last = y;
        if (reached) reachedY = y;
      }
      const span = Math.max(1, last - (first ?? 0));
      spine.style.top = `${first}px`;
      spine.style.height = `${span}px`;
      const p = reduce ? 1 : Math.max(0, Math.min(1, (reachedY - (first ?? 0)) / span));
      fill.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Nav marks the section in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  // Mobile menu closes on Escape or an outside click.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onClick = (e: MouseEvent) => !menuRef.current?.contains(e.target as Node) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [menuOpen]);

  const dark = resolvedTheme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="absolute -top-16 left-3 z-[100] bg-foreground px-3.5 py-2.5 text-background focus:top-3">
        Skip to content
      </a>

      <header className={cn("sticky top-0 z-40 border-b border-transparent bg-background/95 transition-colors duration-300", scrolled && "border-border")}>
        <div ref={menuRef} className="container-page flex h-[72px] items-center justify-between gap-4">
          <a href="#top" className="inline-flex min-h-11 items-center text-lg font-bold tracking-[-0.01em]">
            Vishal Maurya
          </a>

          <nav
            id="nav"
            aria-label="Primary"
            data-open={menuOpen}
            className="flex gap-1 max-md:invisible max-md:absolute max-md:inset-x-0 max-md:top-[72px] max-md:-translate-y-2 max-md:flex-col max-md:gap-0 max-md:border-b max-md:bg-background max-md:px-[var(--gutter)] max-md:pt-2 max-md:pb-4 max-md:opacity-0 max-md:transition-all max-md:duration-200 max-md:data-[open=true]:visible max-md:data-[open=true]:translate-y-0 max-md:data-[open=true]:opacity-100"
          >
            {NAV.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
                className="group relative inline-flex min-h-11 items-center px-3.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground active:text-brand aria-[current=true]:text-foreground max-md:border-b max-md:px-0 max-md:last:border-b-0"
              >
                {label}
                <span className="absolute inset-x-3.5 bottom-2.5 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 ease-story group-aria-[current=true]:scale-x-100 max-md:hidden" />
              </a>
            ))}
          </nav>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="size-11 rounded-full [&_svg]:size-[18px]"
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              onClick={() => setTheme(dark ? "light" : "dark")}
            >
              <Moon className="dark:hidden" aria-hidden />
              <Sun className="hidden dark:block" aria-hidden />
            </Button>
            <Button
              variant="outline"
              className="h-11 rounded-full pr-4 pl-3 text-[15px] md:hidden [&_svg]:size-[18px]"
              aria-controls="nav"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
              Menu
            </Button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* Hero: intro left, portrait right */}
        <section id="top" aria-labelledby="name" className="pt-[clamp(40px,6vw,88px)] pb-[clamp(56px,8vw,104px)]">
          <div className="container-page grid items-center gap-[clamp(32px,6vw,88px)] lg:grid-cols-[7fr_5fr]">
            <div>
              <motion.p {...heroIn(1)} className="mb-3.5 font-semibold text-brand">
                Full-Stack Developer
              </motion.p>
              <motion.h1 {...heroIn(2)} id="name" className="mb-6 text-[clamp(40px,5.6vw,72px)] leading-[0.98] font-bold tracking-[-0.035em]">
                Vishal Maurya
              </motion.h1>
              <motion.p {...heroIn(3)} className="mb-[18px] max-w-[36ch] text-[clamp(18px,1.7vw,22px)] leading-[1.4] font-medium tracking-[-0.01em]">
                I build SaaS products end to end: the interface, the API, the database and the deployment.
              </motion.p>
              <motion.p {...heroIn(4)} className="mb-7 max-w-[56ch] text-[17px] text-muted-foreground">
                For almost four years I&apos;ve shipped React and Next.js front ends, FastAPI, Django and Node.js services, PostgreSQL schemas and Docker
                deployments on AWS, Azure and GCP. Recent work includes multi-tenant platforms, WhatsApp integrations, real-time video and voice, and AI
                features built into the product.
              </motion.p>
              <motion.div {...heroIn(5)} className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button asChild className="h-12 px-[22px] text-base font-semibold">
                  <a href={`mailto:${EMAIL}`}>
                    <Mail aria-hidden />
                    Email me
                  </a>
                </Button>
                <ExtLink href={LINKEDIN}>LinkedIn</ExtLink>
                <ExtLink href={GITHUB}>GitHub</ExtLink>
              </motion.div>
              <motion.dl {...heroIn(6)} className="grid grid-cols-2 gap-5 border-t pt-5 md:grid-cols-3">
                {FACTS.map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm text-faint">{f.label}</dt>
                    <dd className="mt-0.5 font-medium">{f.value}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <motion.figure
              {...heroIn(0, { scale: 0.97 })}
              className="relative -order-1 m-0 grid aspect-square max-w-[420px] place-items-center overflow-hidden rounded-[10px] bg-photo lg:order-none lg:aspect-[4/5] lg:max-w-none"
            >
              <Image src="/avtaar.png" alt="Illustrated portrait of Vishal Maurya" width={500} height={500} priority className="aspect-square w-[86%] object-contain" />
              <figcaption className="absolute inset-x-4 bottom-4 flex justify-between gap-3 text-sm text-[#3c4047]">
                <b className="font-semibold text-[#121417]">Vishal Maurya</b>
                <span>Software Engineer, Aiqwip</span>
              </figcaption>
            </motion.figure>
          </div>
        </section>

        <div ref={storyRef} className="relative">
          {/* Spine sits on the content column's left edge, through every chapter dot. */}
          <div
            ref={spineRef}
            aria-hidden
            className="absolute w-0.5 bg-border"
            style={{ left: "calc(max(0px, (100% - 1200px) / 2) + var(--gutter) + 7px)" }}
          >
            <i ref={fillRef} className="absolute inset-0 origin-top bg-brand transition-transform duration-500 ease-story [transform:scaleY(var(--p,0))]" />
          </div>

          <Chapter id="stack" title="Tech stack" intro="Grouped by layer. Bold tools are the ones I use most." className="pb-[clamp(40px,6vw,72px)]">
            <motion.div {...reveal} className="border-t-2 border-foreground">
              {STACK.map((s) => (
                <div key={s.layer} className="grid items-baseline gap-x-8 gap-y-2.5 border-b py-3 lg:grid-cols-[170px_minmax(0,1fr)]">
                  <h3 className="text-base font-semibold">{s.layer}</h3>
                  <ToolList core={s.core} tools={s.rest} />
                </div>
              ))}
            </motion.div>
          </Chapter>

          <Chapter id="experience" title="Experience" intro="Since 2023 I've owned features from design to release, reviewed code and mentored junior developers.">
            {JOBS.map((job) => (
              <div key={job.when} className="relative grid gap-x-10 gap-y-1.5 border-t py-8 last:border-b md:grid-cols-[170px_minmax(0,1fr)]">
                <span
                  data-dot
                  aria-hidden
                  className={cn(
                    "absolute top-10 left-[calc(var(--spine)*-1+2px)] size-3 rounded-full border-2 border-faint bg-background transition-colors duration-400 data-[reached=true]:border-brand",
                    job.current && "border-brand bg-brand",
                  )}
                />
                <div className="pt-[5px] font-mono text-[13px] text-faint tabular-nums">
                  {job.when}
                  {job.current && <span className="mt-1 block font-sans text-sm font-semibold text-brand">Current role</span>}
                </div>
                <div>
                  <h3 className="text-[21px] leading-[1.3] font-semibold tracking-[-0.01em]">{job.title}</h3>
                  <p className="mt-0.5 mb-3.5 text-muted-foreground">{job.org}</p>
                  <ul className="grid max-w-[70ch] list-disc gap-1.5 pl-[18px] text-muted-foreground marker:text-faint">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </Chapter>

          <Chapter id="projects" title="Projects" intro="Products I've built or rebuilt, most recent first. Live links where the product is public.">
            <Projects />
          </Chapter>

          <Chapter id="contact" title="Contact">
            <motion.div {...reveal}>
              <Card className="grid items-end gap-x-[clamp(32px,5vw,64px)] gap-y-8 rounded-xl border-0 bg-foreground p-[clamp(32px,6vw,72px)] text-background shadow-none lg:grid-cols-[3fr_2fr]">
                <div>
                  <h3 className="text-[clamp(30px,4vw,52px)] leading-[1.04] font-bold tracking-[-0.03em]">Hiring, or building something that needs an engineer?</h3>
                  <p className="mt-4 max-w-[46ch] text-background/75">
                    I&apos;m happy to talk about full-stack, real-time and AI product work. Email is the fastest way to reach me.
                  </p>
                </div>
                <div className="grid gap-1.5">
                  <a className="link inline-flex min-h-11 items-center text-[clamp(16px,1.6vw,20px)] font-semibold [overflow-wrap:anywhere]" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </a>
                  <ExtLink href={LINKEDIN} className="text-lg">
                    LinkedIn
                  </ExtLink>
                  <ExtLink href={GITHUB} className="text-lg">
                    GitHub
                  </ExtLink>
                </div>
              </Card>
            </motion.div>
          </Chapter>
        </div>
      </main>

      <footer className="py-7 text-sm text-faint">
        <div className="container-page flex flex-wrap items-center justify-between gap-4">
          <span>© {new Date().getFullYear()} Vishal Maurya</span>
          <a href="#top" className="link inline-flex min-h-11 items-center">
            Back to top
          </a>
        </div>
      </footer>
    </MotionConfig>
  );
}

function Chapter({ id, title, intro, className, children }: { id: string; title: string; intro?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("py-[clamp(64px,9vw,112px)]", className)}>
      <div className="container-page">
        <motion.div {...reveal} className="mb-[clamp(36px,5vw,56px)] grid items-end gap-x-[clamp(32px,6vw,88px)] gap-y-4 pl-[var(--spine)] lg:grid-cols-[6fr_5fr]">
          <h2 id={`${id}-title`} className="relative text-[clamp(32px,4vw,52px)] leading-[1.02] font-bold tracking-[-0.03em]">
            <span
              data-dot
              aria-hidden
              className="absolute top-1/2 left-[calc(var(--spine)*-1)] -mt-2 size-4 rounded-full border-2 border-faint bg-background transition-colors duration-400 data-[reached=true]:border-brand data-[reached=true]:bg-brand"
            />
            {title}
          </h2>
          {intro && <p className="max-w-[46ch] text-muted-foreground">{intro}</p>}
        </motion.div>
        <div className="pl-[var(--spine)]">{children}</div>
      </div>
    </section>
  );
}

function ExtLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} {...ext} className={cn("link inline-flex min-h-11 items-center gap-1", className)}>
      {children}
      <ArrowUpRight className="size-[0.85em] opacity-60" aria-hidden />
    </a>
  );
}
