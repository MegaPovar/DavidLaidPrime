import { addDays, format, isBefore, isWithinInterval, parseISO, startOfWeek } from "date-fns";
import { ru } from "date-fns/locale";

export const APP_START_WEEK = "2026-05-25";

export const isoDate = (date: Date) => format(date, "yyyy-MM-dd");

export const currentWeekStart = () => {
  const start = isoDate(startOfWeek(new Date(), { weekStartsOn: 1 }));
  return isBefore(parseISO(start), parseISO(APP_START_WEEK)) ? APP_START_WEEK : start;
};

export const nextWeek = (weekStart: string) => isoDate(addDays(parseISO(weekStart), 7));

export const previousWeek = (weekStart: string) => {
  const previous = isoDate(addDays(parseISO(weekStart), -7));
  return isBefore(parseISO(previous), parseISO(APP_START_WEEK)) ? APP_START_WEEK : previous;
};

export const getWeekDays = (weekStart = currentWeekStart()) => {
  const start = parseISO(weekStart);
  const labels = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(start, index);
    return {
      date: isoDate(date),
      day: labels[index],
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
