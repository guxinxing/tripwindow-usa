// Smart Booking Window Calculator (10-Language Localized)
import { getLang } from "./i18n.js";

const CALC_STRINGS = {
  en: {
    rollingMonths: (n, clock, tz) => `Opens ${n} month${n > 1 ? "s" : ""} ahead at ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Releases ${n} days ahead at ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Monthly block release (${my}) at ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `Seasonal release window opens around ${d} (${tz}).`,
    recommendedWeeks: (w) => `Recommended ${w}–${w * 2} weeks in advance (earlier for holidays & sunset slots).`,
    walkup: () => `No advance ticket required—check weather and park alerts 48 hours prior.`,
    fallback: (d) => `Recommended booking target: ${d}.`
  },
  es: {
    rollingMonths: (n, clock, tz) => `Abre ${n} mes${n > 1 ? "es" : ""} antes a las ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Se habilita ${n} días antes a las ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Apertura mensual en bloque (${my}) a las ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `La ventana de temporada abre alrededor del ${d} (${tz}).`,
    recommendedWeeks: (w) => `Recomendado reservar ${w}–${w * 2} semanas antes (antes en festivos o atardeceres).`,
    walkup: () => `No requiere reserva previa; revisa el clima y avisos oficiales 48 horas antes.`,
    fallback: (d) => `Fecha recomendada de reserva: ${d}.`
  },
  "zh-CN": {
    rollingMonths: (n, clock, tz) => `提前 ${n} 个月开放预订（${clock} ${tz}）。`,
    rollingDays: (n, clock, tz) => `提前 ${n} 天开放放票（${clock} ${tz}）。`,
    monthlyDrop: (my, clock, tz) => `按月整批放票（${my}，${clock} ${tz}）。`,
    fixedSeasonal: (d, tz) => `季节性窗口预计于 ${d} 左右开放（${tz}）。`,
    recommendedWeeks: (w) => `建议提前 ${w}–${w * 2} 周预订（节假日及日落时段请更早）。`,
    walkup: () => `无需提前购票或预约，出发前 48 小时查看天气与官网通知即可。`,
    fallback: (d) => `建议在此日期前后完成预订：${d}。`
  },
  ja: {
    rollingMonths: (n, clock, tz) => `${n}ヶ月前の ${clock}（${tz}）に予約受付開始。`,
    rollingDays: (n, clock, tz) => `${n}日前の ${clock}（${tz}）に発売開始。`,
    monthlyDrop: (my, clock, tz) => `月次一括発売（${my}・${clock} ${tz}）。`,
    fixedSeasonal: (d, tz) => `季節予約枠は ${d} 頃に受付開始（${tz}）。`,
    recommendedWeeks: (w) => `${w}〜${w * 2}週間前の予約がおすすめ（祝日や夕暮れ枠はさらに早め）。`,
    walkup: () => `事前予約不要。出発48時間前に天気と公式情報を確認してください。`,
    fallback: (d) => `推奨予約日：${d}。`
  },
  pt: {
    rollingMonths: (n, clock, tz) => `Abre ${n} ${n > 1 ? "meses" : "mês"} antes às ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Libera ${n} dias antes às ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Liberação mensal em lote (${my}) às ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `A janela sazonal abre por volta de ${d} (${tz}).`,
    recommendedWeeks: (w) => `Recomendado reservar ${w}–${w * 2} semanas antes (mais cedo em feriados).`,
    walkup: () => `Não exige reserva antecipada; confira clima e avisos oficiais 48 horas antes.`,
    fallback: (d) => `Data recomendada para reservar: ${d}.`
  },
  ko: {
    rollingMonths: (n, clock, tz) => `방문 ${n}개월 전 ${clock} (${tz})에 예약이 열립니다.`,
    rollingDays: (n, clock, tz) => `방문 ${n}일 전 ${clock} (${tz})에 티켓이 오픈됩니다.`,
    monthlyDrop: (my, clock, tz) => `월별 일괄 오픈 (${my}, ${clock} ${tz}).`,
    fixedSeasonal: (d, tz) => `시즌 예약은 ${d}경 오픈 예정입니다 (${tz}).`,
    recommendedWeeks: (w) => `${w}~${w * 2}주 전 예약을 권장합니다(연휴·일몰 시간대는 더 일찍).`,
    walkup: () => `사전 예약 불필요 — 방문 48시간 전 날씨와 공원 공지를 확인하세요.`,
    fallback: (d) => `권장 예약 날짜: ${d}.`
  },
  fr: {
    rollingMonths: (n, clock, tz) => `Ouverture ${n} mois à l'avance à ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Mise en vente ${n} jours avant à ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Ouverture mensuelle groupée (${my}) à ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `Ouverture saisonnière autour du ${d} (${tz}).`,
    recommendedWeeks: (w) => `Recommandé ${w} à ${w * 2} semaines à l'avance (plus tôt les jours fériés).`,
    walkup: () => `Aucune réservation requise — vérifiez la météo et les alertes 48 h avant.`,
    fallback: (d) => `Date de réservation conseillée : ${d}.`
  },
  de: {
    rollingMonths: (n, clock, tz) => `Öffnet ${n} Monat${n > 1 ? "e" : ""} im Voraus um ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Freigabe ${n} Tage vorher um ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Monatliche Block-Freigabe (${my}) um ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `Saisonale Freigabe voraussichtlich am ${d} (${tz}).`,
    recommendedWeeks: (w) => `Empfohlen ${w}–${w * 2} Wochen im Voraus (an Feiertagen früher).`,
    walkup: () => `Kein Ticket vorab nötig — prüfe 48 Stunden vorher Wetter & Parkhinweise.`,
    fallback: (d) => `Empfohlenes Buchungsziel: ${d}.`
  },
  fil: {
    rollingMonths: (n, clock, tz) => `Magbubukas ${n} buwan bago ang biyahe nang ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Lalabas ang slot ${n} araw bago ang biyahe nang ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Buwanang paglabas ng slot (${my}) nang ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `Bubukas ang seasonal window bandang ${d} (${tz}).`,
    recommendedWeeks: (w) => `Inirerekomendang mag-book ${w}–${w * 2} linggo bago ang biyahe.`,
    walkup: () => `Walang kailangang advance ticket—suriin ang panahon 48 oras bago pumunta.`,
    fallback: (d) => `Inirerekomendang petsa ng booking: ${d}.`
  },
  vi: {
    rollingMonths: (n, clock, tz) => `Mở đặt trước ${n} tháng vào lúc ${clock} ${tz}.`,
    rollingDays: (n, clock, tz) => `Mở bán trước ${n} ngày vào lúc ${clock} ${tz}.`,
    monthlyDrop: (my, clock, tz) => `Mở bán theo đợt hàng tháng (${my}) lúc ${clock} ${tz}.`,
    fixedSeasonal: (d, tz) => `Đợt mở bán theo mùa dự kiến quanh ngày ${d} (${tz}).`,
    recommendedWeeks: (w) => `Nên đặt trước ${w}–${w * 2} tuần (sớm hơn vào dịp lễ và khung giờ hoàng hôn).`,
    walkup: () => `Không cần đặt vé trước — kiểm tra thời tiết và thông báo công viên trước 48 giờ.`,
    fallback: (d) => `Ngày đặt vé khuyến nghị: ${d}.`
  }
};

export function calculateBookingWindow(visitDateStr, rule) {
  if (!visitDateStr || !rule) return null;

  const [y, m, d] = visitDateStr.split("-").map(Number);
  const visitDate = new Date(y, m - 1, d, 12, 0, 0);
  if (isNaN(visitDate.getTime())) return null;

  const lang = getLang() || "en";
  const str = CALC_STRINGS[lang] || CALC_STRINGS.en;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let openDate = new Date(visitDate);
  let detail = "";
  let alarmHour = rule.releaseHour ?? 9;
  let alarmMinute = rule.releaseMinute ?? 0;
  let tzLabel = rule.releaseTzLabel || "Local Time";
  const clock = formatClock(alarmHour, alarmMinute);

  switch (rule.type) {
    case "rolling-months": {
      const months = rule.months || 6;
      openDate = new Date(y, m - 1 - months, d, alarmHour, alarmMinute, 0);
      detail = str.rollingMonths(months, clock, tzLabel);
      break;
    }

    case "rolling-days": {
      const days = rule.days || 30;
      openDate = new Date(visitDate.getTime() - days * 86400000);
      openDate.setHours(alarmHour, alarmMinute, 0, 0);
      detail = str.rollingDays(days, clock, tzLabel);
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
      const my = formatMonthYear(openDate);
      detail = str.monthlyDrop(my, clock, tzLabel);
      break;
    }

    case "fixed-seasonal": {
      const releaseMonth = (rule.releaseMonth ?? 11) - 1;
      const releaseDay = rule.releaseDay ?? 5;
      let releaseYear = y;
      if (releaseMonth >= m - 1) releaseYear = y - 1;
      openDate = new Date(releaseYear, releaseMonth, releaseDay, alarmHour, alarmMinute, 0);
      detail = lang === "en" && rule.customDetail
        ? rule.customDetail
        : str.fixedSeasonal(formatDate(openDate), tzLabel);
      break;
    }

    case "recommended-weeks": {
      const weeks = rule.weeks || 2;
      openDate = new Date(visitDate.getTime() - weeks * 7 * 86400000);
      openDate.setHours(9, 0, 0, 0);
      detail = str.recommendedWeeks(weeks);
      break;
    }

    case "walkup": {
      openDate = new Date(visitDate.getTime() - 2 * 86400000);
      openDate.setHours(9, 0, 0, 0);
      detail = str.walkup();
      break;
    }

    default: {
      openDate = new Date(visitDate.getTime() - 30 * 86400000);
      detail = str.fallback(formatDate(openDate));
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
    alarmClock: `${clock} ${tzLabel}`,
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

function formatMonthYear(date) {
  const locale = getLang() || "en";
  try {
    return date.toLocaleDateString(locale, { month: "long", year: "numeric" });
  } catch {
    return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
  }
}

function formatClock(hour, minute) {
  const period = hour >= 12 ? "PM" : "AM";
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${String(minute).padStart(2, "0")} ${period}`;
}
