import { icsFor } from "./todo";

const isApple = () =>
  typeof navigator !== "undefined" &&
  (/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));

/**
 * Hand a follow-up date to the phone's calendar as an all-day event. On iPhone and iPad, opening the calendar file
 * shows the event with "Add to Calendar"; elsewhere the file downloads and opens in the calendar app.
 */
export function addToCalendar(title: string, date: string): void {
  const ics = icsFor(title.replace(/\s*#[\p{L}\p{N}_-]+/gu, "").trim() || title, date);
  if (isApple()) {
    window.location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    return;
  }
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${date}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}
