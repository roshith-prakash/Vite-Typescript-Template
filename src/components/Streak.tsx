import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { RiFirebaseFill } from "react-icons/ri";

// Types
interface StreakDisplayProps {
  activities?: string[]; // ISO date strings
  maxDays?: number;
  title?: string;
  showBest?: boolean;
}

interface HeatmapDay {
  iso: string;
  count: number;
}

function startOfDayISO(date: string | Date): string {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

function daysBetween(aISO: string, bISO: string): number {
  const a = new Date(aISO);
  const b = new Date(bISO);
  const diff = Math.floor((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
  return diff;
}

function buildActivityMap(activities: string[] = []): Map<string, number> {
  const map = new Map<string, number>();
  activities.forEach((iso) => {
    if (!iso) return;
    const key = startOfDayISO(iso);
    map.set(key, (map.get(key) || 0) + 1);
  });
  return map;
}

function computeStreaks(activityMap: Map<string, number>, todayISO: string) {
  let currentStreak = 0;
  let bestStreak = 0;

  const days = Array.from(activityMap.keys()).sort();

  const pointer = new Date(todayISO);
  pointer.setHours(0, 0, 0, 0);
  let pISO = startOfDayISO(pointer.toISOString());

  while (activityMap.has(pISO)) {
    currentStreak += 1;
    pointer.setDate(pointer.getDate() - 1);
    pISO = startOfDayISO(pointer.toISOString());
  }

  let running = 0;
  let prev: string | null = null;
  days.forEach((d) => {
    if (prev === null) {
      running = 1;
    } else {
      const diff = daysBetween(d, prev);
      if (diff === 1) running += 1;
      else running = 1;
    }
    if (running > bestStreak) bestStreak = running;
    prev = d;
  });

  return { currentStreak, bestStreak };
}

export default function StreakDisplay({
  activities = [],
  maxDays = 30,
  title = "Your Streak",
  showBest = true,
}: StreakDisplayProps) {
  const todayISO = startOfDayISO(new Date().toISOString());

  const activityMap = useMemo(() => buildActivityMap(activities), [activities]);

  const { currentStreak, bestStreak } = useMemo(
    () => computeStreaks(activityMap, todayISO),
    [activityMap, todayISO]
  );

  const heatmap: HeatmapDay[] = useMemo(() => {
    const arr: HeatmapDay[] = [];
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    for (let i = maxDays - 1; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const iso = startOfDayISO(d.toISOString());
      arr.push({ iso, count: activityMap.get(iso) || 0 });
    }
    return arr;
  }, [activityMap, maxDays]);

  function heatClass(count: number): string {
    if (count <= 0) return "bg-gray-100 border-gray-200";
    if (count === 1) return "bg-indigo-200 border-indigo-300";
    if (count === 2) return "bg-indigo-400 border-indigo-500";
    return "bg-indigo-600 border-indigo-700";
  }

  return (
    <div className="max-w-xl w-full p-4 bg-white/80 backdrop-blur rounded-2xl shadow-md border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full bg-gradient-to-br from-amber-100 to-rose-50">
              <RiFirebaseFill className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold leading-5">{title}</h3>
              <p className="text-xs text-muted-foreground">
                Keep the streak alive — small daily actions add up
              </p>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-500">Current</div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="flex items-baseline gap-2"
          >
            <span className="text-3xl font-extrabold">{currentStreak}</span>
            <span className="text-sm text-gray-500">
              day{currentStreak === 1 ? "" : "s"}
            </span>
          </motion.div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Heatmap */}
        <div>
          <div className="text-xs text-gray-600 mb-2 flex items-center justify-between">
            <span>Last {maxDays} days</span>
            <span className="text-[11px] text-gray-400">Today: {todayISO}</span>
          </div>

          <div className="grid grid-cols-7 gap-1">
            {heatmap.map((d) => (
              <div key={d.iso} className="relative">
                <div
                  title={`${d.iso} — ${d.count} activity${
                    d.count === 1 ? "" : "ies"
                  }`}
                  className={`w-[28px] h-[28px] rounded-md border ${heatClass(
                    d.count
                  )} flex items-center justify-center`}
                  aria-label={`${d.iso} ${d.count} activities`}
                >
                  {d.count > 0 ? (
                    <div className="text-[10px] font-semibold text-white">
                      {d.count > 9 ? "9+" : d.count}
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 text-[12px] text-gray-500 flex items-center gap-2">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-gray-100 border border-gray-200"></span>{" "}
              none
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-indigo-200 border border-indigo-300"></span>{" "}
              1
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-indigo-400 border border-indigo-500"></span>{" "}
              2
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded-sm bg-indigo-600 border border-indigo-700"></span>{" "}
              3+
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="text-xs text-gray-600">Streak details</div>

            <div className="mt-3 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Current streak</div>
                  <div className="text-xs text-gray-500">Days in a row</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{currentStreak}</div>
                </div>
              </div>

              {showBest ? (
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Best streak</div>
                    <div className="text-xs text-gray-500">All-time</div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold">{bestStreak}</div>
                  </div>
                </div>
              ) : null}

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">Last active</div>
                  <div className="text-xs text-gray-500">
                    Most recent day with activity
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    {Array.from(activityMap.keys()).sort().pop() || "—"}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="flex-1 rounded-lg py-2 px-3 border border-gray-200 text-sm font-medium hover:shadow-sm">
              View history
            </button>
            <button className="rounded-lg py-2 px-3 bg-indigo-600 text-white text-sm font-medium hover:brightness-95 flex items-center gap-2">
              Keep going
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
