import { ChevronLeft, ChevronRight } from "lucide-react";
import { APP_START_WEEK, nextWeek, previousWeek, weekLabel } from "../utils/dates";
import { Button } from "./ui";

export function WeekNavigator({ weekStart, setWeekStart }: { weekStart: string; setWeekStart: (weekStart: string) => void }) {
  const canGoBack = weekStart > APP_START_WEEK;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button variant="ghost" disabled={!canGoBack} onClick={() => setWeekStart(previousWeek(weekStart))} className={!canGoBack ? "cursor-not-allowed opacity-40" : undefined}>
        <ChevronLeft size={18} />
      </Button>
      <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white">
        {weekLabel(weekStart)}
      </div>
      <Button variant="ghost" onClick={() => setWeekStart(nextWeek(weekStart))}>
        <ChevronRight size={18} />
      </Button>
    </div>
  );
}
