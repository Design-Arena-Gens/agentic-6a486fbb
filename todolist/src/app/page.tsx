"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Clock3,
  Flame,
  Heart,
  LucideIcon,
  Plus,
  Sparkles,
  Sun,
} from "lucide-react";
import { useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

type Palette = {
  id: string;
  label: string;
  gradient: string;
  whisper: string;
  icon: LucideIcon;
};

type Task = {
  id: string;
  title: string;
  description: string;
  vibe: string;
  due: string;
  completed: boolean;
  paletteId: Palette["id"];
};

const palettes: Palette[] = [
  {
    id: "velvet-ember",
    label: "Velvet Ember",
    gradient: "from-rose-400 via-fuchsia-500 to-amber-300",
    whisper: "bg-rose-400/20",
    icon: Flame,
  },
  {
    id: "serene-twilight",
    label: "Serene Twilight",
    gradient: "from-sky-400 via-indigo-500 to-purple-500",
    whisper: "bg-indigo-400/20",
    icon: Sparkles,
  },
  {
    id: "aurora-mist",
    label: "Aurora Mist",
    gradient: "from-emerald-300 via-teal-400 to-cyan-300",
    whisper: "bg-emerald-300/20",
    icon: Heart,
  },
  {
    id: "golden-hour",
    label: "Golden Hour",
    gradient: "from-amber-300 via-orange-400 to-pink-400",
    whisper: "bg-amber-300/20",
    icon: Sun,
  },
];

const INITIAL_TASKS: Task[] = [
  {
    id: "init-1",
    title: "Choreograph onboarding flow",
    description: "Polish micro-interactions and choreograph the welcome arc.",
    vibe: "Design Ritual",
    due: "Today · 5:30 PM",
    completed: false,
    paletteId: "serene-twilight",
  },
  {
    id: "init-2",
    title: "Compose launch announcement",
    description: "Blend product poetry with practical launch logistics.",
    vibe: "Story Craft",
    due: "Tomorrow · 9:00 AM",
    completed: false,
    paletteId: "golden-hour",
  },
  {
    id: "init-3",
    title: "Breathe life into status widgets",
    description: "Refine spring physics & gradient cascades for the dashboard.",
    vibe: "Motion Lab",
    due: "Friday · 2:00 PM",
    completed: true,
    paletteId: "velvet-ember",
  },
];

const progressCircumference = 2 * Math.PI * 54;

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [selectedPalette, setSelectedPalette] = useState<Palette>(palettes[0]);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );
  const progress =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const addTask = () => {
    if (!newTitle.trim()) return;
    const palette = selectedPalette;
    const id = `task-${crypto.randomUUID()}`;

    setTasks((prev) => [
      {
        id,
        title: newTitle.trim(),
        description:
          newDescription.trim() || "A freshly minted intention awaits its spotlight.",
        vibe: palette.label,
        due: "Soon · TBD",
        completed: false,
        paletteId: palette.id,
      },
      ...prev,
    ]);

    setNewTitle("");
    setNewDescription("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      <AnimatedBackdrop />
      <div className="noise-overlay" aria-hidden />
      <main className="relative z-10 flex min-h-screen flex-col">
        <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-20 pt-24 md:px-12 lg:px-20">
          <Hero progress={progress} completed={completedCount} total={tasks.length} />

          <motion.div
            layout
            className="glass-card glow-ring relative mt-14 overflow-hidden border border-white/10 p-10 shadow-2xl"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <AuroraVeil />

            <header className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.45em] text-slate-300/70">
                  Today&apos;s Atelier
                </p>
                <h2 className="font-display text-4xl font-semibold leading-tight text-white drop-shadow-[0_0_30px_rgba(147,112,255,0.35)] sm:text-5xl">
                  Celestial Task Sonata
                </h2>
                <p className="mt-3 max-w-xl text-lg text-slate-200/80">
                  Curate and celebrate each intention. Every tap is a flourish,
                  every completion a standing ovation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <PulseBadge />
                <ProgressOrbit progress={progress} />
              </div>
            </header>

            <LayoutGroup>
              <div className="relative z-10 mt-10 grid gap-12 lg:grid-cols-[1fr_minmax(0,0.9fr)] xl:gap-16">
                <motion.ul
                  layout
                  className="space-y-5"
                  initial={false}
                >
                  <AnimatePresence initial={false}>
                    {tasks.map((task, index) => (
                      <TaskCard
                        key={task.id}
                        task={task}
                        palette={palettes.find((p) => p.id === task.paletteId) ?? palettes[0]}
                        index={index}
                        onToggle={toggleTask}
                      />
                    ))}
                  </AnimatePresence>
                </motion.ul>

                <aside className="glass-card glow-ring relative flex flex-col gap-8 overflow-hidden border border-white/5 p-8">
                  <aside className="relative">
                    <h3 className="font-display text-2xl text-white">
                      Script the next act
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-200/75">
                      Infuse a fresh vignette into your ritual. Craft a title,
                      add a whisper of context, choose a mood, and let the cosmos
                      animate it into existence.
                    </p>
                  </aside>

                  <div className="grid gap-5">
                    <label className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/60">
                      Title
                      <motion.div
                        className="relative mt-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base text-white shadow-[0_18px_45px_-25px_rgba(124,58,237,0.5)] focus-within:border-white/20 focus-within:bg-white/10"
                        whileHover={{ scale: 1.01 }}
                      >
                        <input
                          value={newTitle}
                          onChange={(event) => setNewTitle(event.target.value)}
                          placeholder="Sketch the intention..."
                          className="w-full bg-transparent text-base text-white placeholder:text-slate-300/50 focus:outline-none"
                        />
                      </motion.div>
                    </label>

                    <label className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/60">
                      Scene Notes
                      <motion.div
                        className="relative mt-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-base text-white"
                        whileHover={{ scale: 1.01 }}
                      >
                        <textarea
                          value={newDescription}
                          onChange={(event) => setNewDescription(event.target.value)}
                          placeholder="Set the tone, describe the mood..."
                          rows={3}
                          className="w-full resize-none bg-transparent text-base text-white placeholder:text-slate-300/50 focus:outline-none"
                        />
                      </motion.div>
                    </label>

                    <div className="flex flex-col gap-3">
                      <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/60">
                        Mood Palette
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        {palettes.map((palette) => {
                          const Icon = palette.icon;
                          const isActive = selectedPalette.id === palette.id;
                          return (
                            <button
                              key={palette.id}
                              onClick={() => setSelectedPalette(palette)}
                              className={twMerge(
                                "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-5 text-left transition",
                                isActive
                                  ? "border-white/30 shadow-[0_20px_45px_-25px_rgba(96,165,250,0.9)]"
                                  : "hover:border-white/20 hover:bg-white/10",
                              )}
                            >
                              <span
                                className={twMerge(
                                  "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                                  `bg-gradient-to-br ${palette.gradient}`,
                                )}
                              />
                              <span className="relative flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/30 backdrop-blur">
                                  <Icon className="h-5 w-5 text-white" />
                                </span>
                                <span className="relative">
                                  <span className="block font-semibold text-white">
                                    {palette.label}
                                  </span>
                                  <span className="text-xs uppercase tracking-[0.35em] text-white/60">
                                    {isActive ? "selected" : "tap"}
                                  </span>
                                </span>
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <motion.button
                      onClick={addTask}
                      disabled={!newTitle.trim()}
                      className={twMerge(
                        "group relative mt-4 flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-4 text-sm font-semibold uppercase tracking-[0.5em] text-white transition",
                        newTitle.trim()
                          ? "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-sky-400 shadow-[0_22px_45px_-20px_rgba(168,85,247,0.8)] hover:scale-[1.02]"
                          : "cursor-not-allowed bg-white/10 text-white/40",
                      )}
                      whileHover={{ y: newTitle.trim() ? -2 : 0 }}
                      whileTap={{ scale: newTitle.trim() ? 0.98 : 1 }}
                    >
                      <Plus className="h-4 w-4" />
                      <span>Enlist</span>
                      <motion.span
                        className="absolute inset-0 opacity-0"
                        initial={false}
                        animate={{
                          opacity: newTitle.trim() ? 0.35 : 0,
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        <Shimmer />
                      </motion.span>
                    </motion.button>
                  </div>
                </aside>
              </div>
            </LayoutGroup>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

function Hero(props: { progress: number; completed: number; total: number }) {
  const { progress, completed, total } = props;

  return (
    <div className="relative flex flex-col gap-10 overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 px-10 py-12 shadow-[0_45px_90px_-45px_rgba(56,189,248,0.5)] backdrop-blur-2xl lg:flex-row lg:items-center lg:justify-between">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-xl"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.35em] text-white/70 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          Luminous Agenda
        </span>
        <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-white drop-shadow-[0_0_35px_rgba(56,189,248,0.4)] sm:text-6xl">
          Gild your ambitions with cinematic flair.
        </h1>
        <p className="mt-4 text-lg text-slate-200/80">
          Every to-do becomes a performance. Glide through your day with aurora
          gradients, orchestral motion, and a dash of classic reverie.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card glow-ring relative flex w-full max-w-xs flex-col items-center gap-6 overflow-hidden px-8 py-10"
      >
        <motion.div
          className="relative flex h-40 w-40 items-center justify-center rounded-full bg-white/5 backdrop-blur"
          animate={{
            rotate: ["0deg", "8deg", "-6deg", "0deg"],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="h-40 w-40 rotate-[-90deg]" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="2"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="url(#progressGradient)"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={progressCircumference}
              strokeDashoffset={progressCircumference * ((100 - progress) / 100)}
              animate={{ strokeDashoffset: progressCircumference * ((100 - progress) / 100) }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id="progressGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
          <motion.div
            className="absolute grid place-items-center rounded-full bg-black/50 px-6 py-5 text-center"
            layout
          >
            <span className="text-xs uppercase tracking-[0.45em] text-white/60">
              Brilliance
            </span>
            <span className="font-display text-4xl text-white">{progress}%</span>
          </motion.div>
        </motion.div>

        <div className="flex items-center gap-6 text-sm uppercase tracking-[0.35em] text-white/60">
          <div className="text-left">
            <p className="text-[0.6rem]">Completed</p>
            <p className="mt-1 text-lg font-semibold text-white">{completed}</p>
          </div>
          <span className="h-10 w-px bg-white/20" />
          <div className="text-left">
            <p className="text-[0.6rem]">Total Acts</p>
            <p className="mt-1 text-lg font-semibold text-white">{total}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function TaskCard(props: {
  task: Task;
  palette: Palette;
  index: number;
  onToggle: (id: string) => void;
}) {
  const { task, palette, index, onToggle } = props;
  const Icon = palette.icon;
  const isComplete = task.completed;

  return (
    <motion.li
      layout
      className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-xl"
      initial={{ opacity: 0, y: 35, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.97 }}
      transition={{ duration: 0.55, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.span
        className={twMerge(
          "absolute inset-0 opacity-20 blur-[60px]",
          `bg-gradient-to-br ${palette.gradient}`,
        )}
        animate={{ opacity: isComplete ? 0.35 : 0.2 }}
        transition={{ duration: 0.6 }}
        aria-hidden
      />

      <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <button
          onClick={() => onToggle(task.id)}
          className="relative flex items-start gap-4 text-left focus:outline-none"
        >
          <span className="relative mt-1 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-black/40 shadow-[0_10px_30px_rgba(67,56,202,0.45)] backdrop-blur">
            <AnimatePresence initial={false} mode="wait">
              {isComplete ? (
                <motion.span
                  key="checked"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </motion.span>
              ) : (
                <motion.span
                  key="circle"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Circle className="h-5 w-5 text-white/70" />
                </motion.span>
              )}
            </AnimatePresence>
            <motion.span
              className="absolute inset-0 rounded-2xl"
              animate={{ boxShadow: isComplete ? "0 0 35px rgba(56,149,255,0.55)" : "0 0 0 rgba(0,0,0,0)" }}
              transition={{ duration: 0.6 }}
            />
            <motion.span className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/35 to-transparent opacity-0 transition group-hover:opacity-100" />
          </span>

          <span>
            <span className="inline-flex items-center gap-3">
              <motion.span
                className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs uppercase tracking-[0.35em] text-white/70"
                layout
              >
                Act {String(index + 1).padStart(2, "0")}
              </motion.span>
              <Icon className="h-4 w-4 text-white/70" />
            </span>
            <span className="mt-3 block font-display text-2xl text-white">
              {task.title}
            </span>
            <span className="mt-2 block text-sm leading-relaxed text-slate-200/75">
              {task.description}
            </span>
          </span>
        </button>

        <div className="flex flex-col items-end gap-4 text-right">
          <motion.span
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/60"
            layout
          >
            <Clock3 className="h-3.5 w-3.5" />
            {task.due}
          </motion.span>

          <motion.span
            className={twMerge(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-white",
              `bg-gradient-to-r ${palette.gradient}`,
            )}
            layout
          >
            {task.vibe}
          </motion.span>
        </div>
      </div>
    </motion.li>
  );
}

function PulseBadge() {
  return (
    <motion.div
      className="relative overflow-hidden rounded-full border border-rose-200/40 bg-rose-100/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-rose-100/90"
      animate={{ boxShadow: ["0 0 0 rgba(255, 159, 243, 0.0)", "0 0 35px rgba(255, 159, 243, 0.45)", "0 0 0 rgba(255, 159, 243, 0.0)"] }}
      transition={{ duration: 3.8, repeat: Infinity }}
    >
      <span className="relative z-10 flex items-center gap-3">
        <Flame className="h-4 w-4" />
        Electric focus
      </span>
      <motion.span
        className="absolute inset-0 opacity-40"
        style={{
          background: "radial-gradient(circle at 0% 50%, rgba(255,0,128,0.5), transparent 60%)",
        }}
        animate={{ x: ["-40%", "140%"] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}

function ProgressOrbit({ progress }: { progress: number }) {
  return (
    <motion.div
      className="relative flex items-center gap-6 rounded-[2.5rem] border border-white/10 bg-black/40 px-6 py-4 shadow-[0_35px_70px_-35px_rgba(165,180,252,0.6)]"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="relative h-16 w-16 rounded-full border border-white/15"
        animate={{ rotate: 360 }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute inset-0 rounded-full border border-dashed border-white/15" />
        <motion.span
          className="absolute left-[10%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300 via-blue-300 to-violet-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <motion.span
          className="absolute inset-[0.55rem] rounded-full bg-gradient-to-br from-white/10 to-transparent"
          animate={{
            opacity: [0.35, 0.7, 0.35],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      <div>
        <p className="text-xs uppercase tracking-[0.35em] text-white/60">
          Orbit Status
        </p>
        <p className="mt-1 font-display text-3xl text-white">{progress}% alight</p>
      </div>
    </motion.div>
  );
}

function Shimmer() {
  return (
    <span className="absolute inset-0 block bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.6),transparent_60%)] opacity-60 mix-blend-screen" />
  );
}

function AnimatedBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute -left-32 top-[-18rem] h-[28rem] w-[28rem] rounded-full blur-[160px]"
        style={{ background: "radial-gradient(circle, rgba(89,0,255,0.55), transparent 70%)" }}
        animate={{ y: ["0%", "12%", "-14%", "0%"], x: ["0%", "10%", "-12%", "0%"] }}
        transition={{ duration: 45, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10rem] top-[20%] h-[24rem] w-[24rem] rounded-full blur-[140px]"
        style={{ background: "radial-gradient(circle, rgba(255,104,218,0.58), transparent 68%)" }}
        animate={{ y: ["0%", "-8%", "12%", "0%"], x: ["0%", "-10%", "8%", "0%"] }}
        transition={{ duration: 52, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="orb-gradient absolute left-1/2 top-[60%] h-[26rem] w-[26rem] -translate-x-1/2 rounded-full opacity-40 blur-[180px]"
        animate={{ scale: [0.85, 1.05, 0.9], rotate: [0, 12, -10, 0] }}
        transition={{ duration: 38, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function AuroraVeil() {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0 opacity-40"
      animate={{ opacity: [0.35, 0.6, 0.35] }}
      transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute inset-x-[-30%] top-[-45%] h-[24rem] rounded-full bg-gradient-to-r from-cyan-300/40 via-fuchsia-400/35 to-violet-500/30 blur-[120px]" />
      <div className="absolute inset-x-[-10%] bottom-[-35%] h-[18rem] rounded-full bg-gradient-to-r from-rose-400/30 via-purple-500/32 to-sky-400/25 blur-[110px]" />
    </motion.div>
  );
}
