import { addDays, format, isWithinInterval, parseISO, startOfWeek } from "date-fns";
import { ru } from "date-fns/locale";

export const isoDate = (date: Date) => format(date, "yyyy-MM-dd");

export const currentWeekStart = () => isoDate(startOfWeek(new Date(), { weekStartsOn: 1 }));

export const getWeekDays = (weekStart = currentWeekStart()) => {
  const start = parseISO(weekStart);
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    return {
      date: isoDate(date),
      day: format(date, "EE", { locale: ru }),
      label: format(date, "d MMM", { locale: ru }),
    };
  });
};

export const isDateInWeek = (date: string, weekStart = currentWeekStart()) => {
  const start = parseISO(weekStart);
  return isWithinInterval(parseISO(date), { start, end: addDays(start, 6) });
};

export const prettyDate = (date: string) => format(parseISO(date), "d MMMM", { locale: ru });

export const weekLabel = (weekStart = currentWeekStart()) => {
  const days = getWeekDays(weekStart);
  return `${days[0].label} - ${days[6].label}`;
};
