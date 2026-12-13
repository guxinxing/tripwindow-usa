// Smart Booking Window Calculator (Locale-Aware)
import { getLang } from "./i18n.js";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export function calculateBookingWindow(visitDateStr, rule) {
  if (!visitDateStr || !rule) return null;

  const [y, m, d] = visitDateStr.split("-").map(Number);
  const visitDate = new Date(y, m - 1, d, 12, 0, 0);
  if (isNaN(visitDate.getTime())) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let openDate = new Date(visitDate);
  let detail = "";
  let alarmHour = rule.releaseHour ?? 9;
  let alarmMinute = rule.releaseMinute ?? 0;
  let tzLabel = rule.releaseTzLabel || "Local Time";

  switch (rule.type) {
    case "rolling-months": {
      const months = rule.months || 6;
      openDate = new Date(y, m - 1 - months, d, alarmHour, alarmMinute, 0);
      detail = `Opens ${months} month${months > 1 ? "s" : ""} ahead at ${formatClock(alarmHour, alarmMinute)} ${tzLabel}.`;
      break;
    }

    case "rolling-days": {
      const days = rule.days || 30;
      openDate = new Date(visitDate.getTime() - days * 86400000);
      openDate.setHours(alarmHour, alarmMinute, 0, 0);
      detail = `Releases ${days} days ahead at ${formatClock(alarmHour, alarmMinute)} ${tzLabel}.`;
      break;
    }

    case "monthly-drop": {
      const monthsPrior = rule.monthsPrior ?? 5;
      const dropDay = rule.dropDay ?? 15;
      let targetMonthIndex = (m - 1) - monthsPrior;
      if (rule.blockStartDay && d < rule.blockStartDay) {
        targetMonthIndex -= 1;
      }
      openDate = new Date(y, targetMonthIndex, dropDay, alarmHour, alarmMinute, 0);
      detail = `Monthly block release (${MONTH_NAMES[openDate.getMonth()]} ${openDate.getFullYear()}) at ${formatClock(alarmHour, alarmMinute)} ${tzLabel}.`;
      break;
    }

    case "fixed-seasonal": {
      const releaseMonth = (rule.releaseMonth ?? 11) - 1;
      const releaseDay = rule.releaseDay ?? 5;
      let releaseYear = y;
      if (releaseMonth >= m - 1) releaseYear = y - 1;
      openDate = new Date(releaseYear, releaseMonth, releaseDay, alarmHour, alarmMinute, 0);
      detail = rule.customDetail || `Seasonal release window opens around ${formatDate(openDate)} (${tzLabel}).`;
      break;
    }

    case "recommended-weeks": {
      const weeks = rule.weeks || 2;
      openDate = new Date(visitDate.getTime() - weeks * 7 * 86400000);
      openDate.setHours(9, 0, 0, 0);
      detail = `Recommended ${weeks}–${weeks * 2} weeks in advance (earlier for holidays & sunset slots).`;
      break;
    }

    case "walkup": {
      openDate = new Date(visitDate.getTime() - 2 * 86400000);
      openDate.setHours(9, 0, 0, 0);
      detail = `No advance ticket required—check weather and park alerts 48 hours prior.`;
      break;
    }

    default: {
      openDate = new Date(visitDate.getTime() - 30 * 86400000);
      detail = `Recommended booking target: ${formatDate(openDate)}.`;
    }
  }

  const diffDays = Math.ceil((openDate.getTime() - today.getTime()) / 86400000);
  let status = "upcoming";
  if (diffDays === 0) status = "today";
  else if (diffDays < 0) status = "open";

  return {
    openDate,
    visitDate,
    formattedOpenDate: formatDate(openDate),
    formattedVisitDate: formatDate(visitDate),
    alarmClock: `${formatClock(alarmHour, alarmMinute)} ${tzLabel}`,
    detail,
    status,
    diffDays
  };
}

export function formatDate(date) {
  const locale = getLang() || "en";
  try {
    return date.toLocaleDateString(locale, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  } catch {
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }
}

function formatClock(hour, minute) {
  const period = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${String(minute).padStart(2, "0")} ${period}`;
}
