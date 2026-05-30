import { useEffect, useState } from "react";
import Cursor from "./components/Cursor";
import Reveal from "./components/Reveal";
import Marquee from "./components/Marquee";

const NAV = [
  { id: "concept", label: "Concept" },
  { id: "identity", label: "Visual Identity" },
  { id: "hero", label: "Hero" },
  { id: "interaction", label: "Interaction" },
  { id: "structure", label: "Structure" },
  { id: "signature", label: "Signature" },
  { id: "stack", label: "Stack" },
  { id: "refs", label: "References" },
];

const PALETTE = [
  { name: "VOID BLACK", hex: "#050505", bg: "#050505", text: "#ededed" },
  { name: "BLOOD", hex: "#E10600", bg: "#E10600", text: "#050505" },
  { name: "TOXIC", hex: "#C6FF00", bg: "#C6FF00", text: "#050505" },
  { name: "BONE", hex: "#EDEDED", bg: "#EDEDED", text: "#050505" },
  { name: "ASH", hex: "#5A5A5E", bg: "#5A5A5E", text: "#ededed" },
];

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-GB", { hour12: false }) + " UTC±00"
      );
    tick();
    const i = setInterval(tick, 1000);
    return () => clearInterval(i);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "";
  }, [navOpen]);

  const go = (id: string) => {
    setNavOpen(false);
    setTimeout(
      () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }),
      navOpen ? 350 : 0
    );
  };

  return (
    <div className="grain scanlines relative min-h-screen bg-void text-bone selection:bg-blood">
      <Cursor />

      {/* progress bar */}
      <div
        className="fixed top-0 left-0 z-[9996] h-[3px] bg-blood"
        style={{ width: `${progress}%` }}
      />

      {/* ---------- TOP BAR ---------- */}
      <header className="fixed inset-x-0 top-0 z-[9990] flex items-center justify-between px-4 py-4 md:px-8 mix-blend-difference">
        <button
          onClick={() => go("top")}
          className="font-heavy text-lg tracking-tighter"
        >
          VØIDSECT
        </button>
        <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-bone md:block">
          {time}
        </div>
        <button
          onClick={() => setNavOpen((o) => !o)}
          data-hover
          className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em]"
        >
          <span>{navOpen ? "Close" : "Index"}</span>
          <span className="flex flex-col gap-[5px]">
            <span
              className={`block h-[2px] w-7 bg-bone transition-transform ${
                navOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-7 bg-bone transition-opacity ${
                navOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-7 bg-bone transition-transform ${
                navOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </header>

      {/* ---------- FULLSCREEN NAV ---------- */}
      <nav
        className={`fixed inset-0 z-[9989] flex flex-col justify-center bg-blood px-4 transition-[clip-path] duration-[600ms] md:px-12 ${
          navOpen ? "[clip-path:circle(150%_at_100%_0)]" : "[clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <ul className="space-y-0">
          {NAV.map((n, i) => (
            <li key={n.id} className="border-t border-void/30 last:border-b">
              <button
                onClick={() => go(n.id)}
                data-hover
                className="group flex w-full items-baseline justify-between py-3 text-left text-void md:py-4"
              >
                <span className="font-mono text-xs">0{i + 1}</span>
                <span className="font-display text-5xl leading-none tracking-tight transition-transform duration-300 group-hover:translate-x-[-10px] md:text-8xl">
                  {n.label}
                </span>
                <span className="font-mono text-xs opacity-0 transition-opacity group-hover:opacity-100">
                  ↗
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* ---------- HERO ---------- */}
      <section id="top" className="relative h-[100svh] w-full overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/70" />

        {/* corner hud */}
        <div className="absolute left-4 top-24 z-10 font-mono text-[10px] uppercase tracking-[0.3em] text-ash md:left-8">
          <p className="text-blood">● REC</p>
          <p>CH—66.6</p>
          <p>NO SIGNAL</p>
        </div>
        <div className="absolute right-4 top-24 z-10 text-right font-mono text-[10px] uppercase tracking-[0.3em] text-ash md:right-8">
          <p>EST. 20XX</p>
          <p>ANTI—FASHION</p>
          <p>VOL. 001</p>
        </div>

        <div className="relative z-10 flex h-full flex-col justify-end px-4 pb-16 md:px-8 md:pb-20">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-toxic flicker">
            Transmission from the dead channel
          </p>
          <h1
            className="glitch font-display text-[20vw] leading-[0.78] tracking-tighter md:text-[16vw]"
            data-text="VØIDSECT"
          >
            VØIDSECT
          </h1>
          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md font-mono text-sm text-bone/80">
              A concept dossier for an intense digital experience. Dread is the
              product. You are not the customer — you are the witness.
            </p>
            <button
              onClick={() => go("concept")}
              data-hover
              className="self-start border border-bone px-6 py-3 font-mono text-[11px] uppercase tracking-[0.3em] transition-colors hover:bg-toxic hover:text-void md:self-auto"
            >
              Enter the broadcast ↓
            </button>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <div className="border-y border-bone/15 bg-blood py-3 font-heavy text-2xl uppercase text-void md:text-4xl">
        <Marquee text="DREAD AS PRODUCT" />
      </div>

      {/* ---------- 01 CONCEPT ---------- */}
      <Section id="concept" index="01" title="Concept Statement">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-8 md:col-start-1">
            <p className="font-syne text-3xl leading-[1.15] font-medium md:text-5xl">
              The moment it loads, the screen{" "}
              <span className="text-blood">flatlines into black</span> — a single
              red rim-lit figure breathes through 35mm grain while the title{" "}
              <span className="stroke-blood">tears itself apart</span> in glitch.
              No welcome. No comfort. Just the sensation that you've intercepted a
              broadcast that was never meant for you.
            </p>
          </Reveal>
          <Reveal className="md:col-span-3 md:col-start-10" delay={150}>
            <div className="border-l border-bone/20 pl-5 font-mono text-xs uppercase leading-relaxed tracking-[0.2em] text-ash">
              <p className="text-toxic">// brief</p>
              <p className="mt-3">Brand — VØIDSECT</p>
              <p>Niche — Anti-fashion / Tech-house</p>
              <p>Emotion — Dread × Power</p>
              <p className="mt-3 text-bone">
                Would this make you whisper "what the hell is this"? That is the
                only KPI.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- 02 VISUAL IDENTITY ---------- */}
      <Section id="identity" index="02" title="Visual Identity">
        <div className="space-y-12">
          {/* palette */}
          <Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden border border-bone/15 md:grid-cols-5">
              {PALETTE.map((c) => (
                <div
                  key={c.name}
                  data-hover
                  className="group relative flex aspect-square flex-col justify-between p-4 transition-transform duration-300 hover:z-10 hover:scale-[1.03]"
                  style={{ background: c.bg, color: c.text }}
                >
                  <span className="font-mono text-[10px] uppercase tracking-widest">
                    {c.name}
                  </span>
                  <span className="font-heavy text-sm md:text-lg">{c.hex}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            <Reveal>
              <SpecBlock label="Typography">
                <p className="font-display text-4xl tracking-tight">ANTON</p>
                <p className="font-heavy text-xl">ARCHIVO BLACK</p>
                <p className="mt-3 font-mono text-xs text-ash">
                  Display: brutal, oversized condensed grotesque set at 16vw,
                  letter-spacing crushed to negative.
                </p>
                <p className="mt-2 font-mono text-xs text-ash">
                  Body: Space Mono — terminal voice, all-caps labels, fixed-width
                  dread.
                </p>
              </SpecBlock>
            </Reveal>
            <Reveal delay={120}>
              <SpecBlock label="Texture / Grain">
                <p className="font-syne text-2xl">Living film noise</p>
                <p className="mt-3 font-mono text-xs text-ash">
                  Animated fractal-noise overlay at 7% opacity, screen-blended,
                  jittering 3 steps per frame. CRT scanlines layered above.
                  Everything feels analog, decaying, surveilled.
                </p>
              </SpecBlock>
            </Reveal>
            <Reveal delay={240}>
              <SpecBlock label="Light / Shadow">
                <p className="font-syne text-2xl">Single source. No mercy.</p>
                <p className="mt-3 font-mono text-xs text-ash">
                  Chiaroscuro extremes — one blood-red rim light, 90% of every
                  frame swallowed in void black. Shadows are the negative space
                  that does the talking.
                </p>
              </SpecBlock>
            </Reveal>
          </div>
        </div>
      </Section>

      <div className="border-y border-bone/15 bg-toxic py-3 font-heavy text-2xl uppercase text-void md:text-4xl">
        <Marquee text="NO SAFE IDEAS / NO CORPORATE COMPROMISE" reverse />
      </div>

      {/* ---------- 03 HERO BREAKDOWN ---------- */}
      <Section id="hero" index="03" title="Hero Breakdown">
        <div className="grid gap-px border border-bone/15 md:grid-cols-2">
          <DataRow k="Above the fold" v="Full-bleed rim-lit figure, bottom-anchored 16vw title, HUD telemetry pinned to all four corners. Negative space = 70% void." />
          <DataRow k="Motion behavior" v="Title fractures via RGB-split glitch on a loop; parallax depth on the figure; scroll-jacked descent into the broadcast with smoothed inertia (Lenis)." />
          <DataRow k="Sound design" v="Optional ambient hum — sub-bass drone, intermittent static bursts and a faint heartbeat. Muted by default with a single toggle." />
          <DataRow k="First-second hook" v="A red 'REC ●' blinks, the title tears, the figure breathes. Within one second the user feels watched — not welcomed." />
        </div>
      </Section>

      {/* ---------- 04 INTERACTION ---------- */}
      <Section id="interaction" index="04" title="Interaction Design">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <FeatureCard n="A" title="Cursor as weapon">
              Native cursor killed. A bone dot leads, a blood ring chases with
              inertia and inverts via difference-blend over imagery. On any
              interactive target it swells and turns toxic-green. (Move your
              mouse — you're using it now.)
            </FeatureCard>
          </Reveal>
          <Reveal delay={120}>
            <FeatureCard n="B" title="Hover = consequence">
              Links scale, fill, and shove sideways. Color swatches lift out of
              the grid. Nav words slide and reveal an arrow. Every micro-state is
              violent, fast, deliberate.
            </FeatureCard>
          </Reveal>
          <Reveal delay={60}>
            <FeatureCard n="C" title="Scroll as descent">
              Smoothed scroll-jacking, broken asymmetric grid, mask-reveal text
              that rises from below the fold. Marquees rip horizontally in
              opposing directions to disorient.
            </FeatureCard>
          </Reveal>
          <Reveal delay={180}>
            <FeatureCard n="D" title="Transitions as cuts">
              Page changes detonate as full-bleed wipes in blood-red — a circular
              clip-path eats the screen from the top-right (open the Index to feel
              it). Hard cuts, never fades.
            </FeatureCard>
          </Reveal>
        </div>
      </Section>

      {/* ---------- 05 STRUCTURE ---------- */}
      <Section id="structure" index="05" title="Structural Layout">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h3 className="font-display text-5xl tracking-tight md:text-7xl">
              BROKEN
              <br />
              <span className="stroke">BY DESIGN</span>
            </h3>
            <p className="mt-5 font-mono text-xs leading-relaxed text-ash">
              A 12-column grid intentionally violated — columns start mid-page,
              text hangs off edges, modules overlap and bleed. Symmetry is the
              enemy. Navigation is hidden behind a fullscreen blood-red overlay.
            </p>
          </Reveal>
          <Reveal className="md:col-span-7" delay={120}>
            <div className="grid gap-px border border-bone/15">
              {[
                ["INTERCEPT", "Hero — make them feel watched."],
                ["MANIFESTO", "Concept — state the threat plainly."],
                ["SPECIMEN", "Identity — the visual language as evidence."],
                ["MECHANISM", "Interaction — how it gets under the skin."],
                ["RUPTURE", "Signature — the screenshot moment."],
                ["SIGN-OFF", "Stack & refs — close the transmission."],
              ].map(([t, d], i) => (
                <div
                  key={t}
                  data-hover
                  className="group flex items-center gap-4 p-4 transition-colors hover:bg-bone hover:text-void"
                >
                  <span className="font-mono text-[10px] text-blood group-hover:text-void">
                    0{i + 1}
                  </span>
                  <span className="font-heavy text-lg">{t}</span>
                  <span className="ml-auto text-right font-mono text-[11px] text-ash group-hover:text-void">
                    {d}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ---------- 06 SIGNATURE MOMENT ---------- */}
      <section
        id="signature"
        className="relative overflow-hidden border-y border-bone/15 bg-bone py-24 text-void md:py-40"
      >
        <div className="px-4 md:px-8">
          <Reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-blood">
              06 — Signature Moment
            </p>
            <h2 className="mt-6 font-display text-[15vw] leading-[0.8] tracking-tighter">
              THE
              <br />
              <span className="text-blood">FLATLINE</span>
            </h2>
            <p className="mt-8 max-w-2xl font-syne text-2xl leading-snug md:text-3xl">
              Scroll to a trigger point and the entire site{" "}
              <span className="bg-void px-1 text-bone">dies</span> — screen cuts to
              pure black, audio drops, a single white EKG line drags across and
              flatlines with one sustained tone. Then it{" "}
              <span className="text-blood">snaps back to life</span>, glitching, in
              full color. That's the frame people screenshot.
            </p>
          </Reveal>
        </div>
        <div className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[28vw] leading-none tracking-tighter text-void/5">
          666
        </div>
      </section>

      {/* ---------- 07 STACK ---------- */}
      <Section id="stack" index="07" title="Tech Stack">
        <div className="flex flex-wrap gap-3">
          {[
            "GSAP + ScrollTrigger",
            "Three.js / WebGL Shaders",
            "Lenis Smooth Scroll",
            "Framer Motion",
            "React + Vite",
            "Tailwind CSS",
            "Custom GLSL Grain",
            "Web Audio API",
            "Splitting.js",
          ].map((t) => (
            <span
              key={t}
              data-hover
              className="fill-hover border border-bone/30 px-4 py-2 font-mono text-xs uppercase tracking-widest text-bone"
            >
              {t}
            </span>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 max-w-2xl font-mono text-xs leading-relaxed text-ash">
            WebGL handles the displacement and chromatic-aberration shaders. GSAP
            + ScrollTrigger orchestrate the scroll-jacked descent and the flatline
            trigger. Lenis smooths the inertia. Web Audio drives the optional
            drone. This very page is a lightweight proof — built with React, Vite
            and Tailwind, hand-rolled cursor, grain and glitch.
          </p>
        </Reveal>
      </Section>

      {/* ---------- 08 REFERENCES ---------- */}
      <Section id="refs" index="08" title="Reference Inspiration">
        <div className="grid gap-px border border-bone/15 md:grid-cols-5">
          {[
            ["BALENCIAGA", "Hostile luxury, void backdrops"],
            ["RICK OWENS", "Brutalist silhouette, darkness"],
            ["OFF—WHITE", "Industrial type, quotation marks"],
            ["ACTIVE THEORY", "WebGL spectacle, AWWWARDS"],
            ["RESN", "Cinematic interaction craft"],
          ].map(([t, d], i) => (
            <div
              key={t}
              data-hover
              className="group relative flex aspect-[3/4] flex-col justify-between p-4 transition-colors hover:bg-blood hover:text-void"
            >
              <span className="font-mono text-[10px] text-ash group-hover:text-void">
                R—0{i + 1}
              </span>
              <div>
                <p className="font-heavy text-base leading-tight">{t}</p>
                <p className="mt-2 font-mono text-[10px] uppercase leading-snug text-ash group-hover:text-void">
                  {d}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------- FOOTER ---------- */}
      <footer className="border-t border-bone/15 px-4 py-16 md:px-8">
        <div
          className="glitch font-display text-[22vw] leading-[0.8] tracking-tighter md:text-[16vw]"
          data-text="END/TX"
        >
          END/TX
        </div>
        <div className="mt-8 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.3em] text-ash md:flex-row">
          <span>VØIDSECT — Concept Dossier Vol.001</span>
          <span className="text-blood">● TRANSMISSION TERMINATED</span>
          <span>Designed to be screenshotted</span>
        </div>
      </footer>
    </div>
  );
}

/* ---------- helpers ---------- */
function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="px-4 py-20 md:px-8 md:py-32">
      <Reveal>
        <div className="mb-10 flex items-end justify-between border-b border-bone/15 pb-4 md:mb-16">
          <h2 className="font-display text-4xl tracking-tight md:text-6xl">
            {title}
          </h2>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-blood">
            [{index}]
          </span>
        </div>
      </Reveal>
      {children}
    </section>
  );
}

function SpecBlock({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="h-full border border-bone/15 p-6">
      <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-toxic">
        // {label}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

function DataRow({ k, v }: { k: string; v: string }) {
  return (
    <div
      data-hover
      className="group p-6 transition-colors hover:bg-bone hover:text-void"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood group-hover:text-void">
        {k}
      </p>
      <p className="mt-3 font-syne text-lg leading-snug">{v}</p>
    </div>
  );
}

function FeatureCard({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      data-hover
      className="group h-full border border-bone/15 p-6 transition-all duration-300 hover:border-toxic md:p-8"
    >
      <div className="flex items-start justify-between">
        <h3 className="font-heavy text-xl md:text-2xl">{title}</h3>
        <span className="font-display text-4xl text-bone/15 transition-colors group-hover:text-blood">
          {n}
        </span>
      </div>
      <p className="mt-4 font-mono text-xs leading-relaxed text-ash">
        {children}
      </p>
    </div>
  );
}
