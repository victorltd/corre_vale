import type { CollectionEntry } from 'astro:content';

export type CorridaEntry = CollectionEntry<'corridas'>;
export type CorridaData = CorridaEntry['data'];

const MESES = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

const MESES_CURTOS = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
];

const DIAS_SEMANA = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

const DIAS_SEMANA_CURTOS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

export function parseDateParts(dateStr: string) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return { year, month, day };
}

export function getLocalDateObject(dateStr: string): Date {
  const { year, month, day } = parseDateParts(dateStr);
  return new Date(year, month - 1, day, 12, 0, 0);
}

export function getDayNumber(dateStr: string): string {
  const { day } = parseDateParts(dateStr);
  return String(day).padStart(2, '0');
}

export function getShortMonth(monthOrDate: string): string {
  const month = Number(monthOrDate.split('-')[1]);
  return MESES_CURTOS[month - 1] ?? '';
}

export function getShortWeekday(dateStr: string): string {
  const d = getLocalDateObject(dateStr);
  return DIAS_SEMANA_CURTOS[d.getDay()] ?? '';
}

export function getMonthKey(corrida: Pick<CorridaData, 'mes' | 'data'>): string {
  return corrida.data ? corrida.data.slice(0, 7) : corrida.mes;
}

export function getMonthLabel(monthKey: string): string {
  const [year, month] = monthKey.split('-').map(Number);
  return `${MESES[month - 1]} ${year}`;
}

export function formatDateFull(dateStr: string): string {
  const { year, month, day } = parseDateParts(dateStr);
  const d = getLocalDateObject(dateStr);
  const weekday = DIAS_SEMANA[d.getDay()];
  return `${weekday}, ${day} de ${MESES[month - 1].toLowerCase()} de ${year}`;
}

export function formatDateShort(dateStr: string): string {
  const { year, month, day } = parseDateParts(dateStr);
  return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
}

export function formatDisplayDate(corrida: Pick<CorridaData, 'mes' | 'data'>): string {
  if (corrida.data) {
    return formatDateFull(corrida.data);
  }
  return `Previsão · ${getMonthLabel(corrida.mes)} (dia a confirmar)`;
}

export function formatShortDisplayDate(corrida: Pick<CorridaData, 'mes' | 'data'>): string {
  if (corrida.data) {
    return formatDateShort(corrida.data);
  }
  return `Previsão · ${getMonthLabel(corrida.mes)}`;
}

/**
 * Remove duplicações de cidade/estado do localLargada para exibição limpa.
 * Ex: "Projeto Bebedouro — Petrolina, PE" + Petrolina/PE -> "Projeto Bebedouro, Petrolina · PE"
 */
export function formatLocationClean(
  corrida: Pick<CorridaData, 'localLargada' | 'cidade' | 'estado'>
): string {
  const raw = corrida.localLargada
    .replace(/\s*[—–-]\s*(Petrolina|Juazeiro|Sobradinho)(,\s*(PE|BA))?$/i, '')
    .replace(/,\s*(PE|BA)$/i, '')
    .trim();

  if (raw.toLowerCase().includes(corrida.cidade.toLowerCase())) {
    return raw;
  }
  return `${raw}, ${corrida.cidade} · ${corrida.estado}`;
}

export function sortCorridas(list: CorridaData[]): CorridaData[] {
  return [...list].sort((a, b) => {
    const monthCmp = a.mes.localeCompare(b.mes);
    if (monthCmp !== 0) return monthCmp;
    if (a.data && b.data) return a.data.localeCompare(b.data);
    if (a.data && !b.data) return -1;
    if (!a.data && b.data) return 1;
    return a.nome.localeCompare(b.nome, 'pt-BR');
  });
}

export const STATUS_META: Record<
  CorridaData['status'],
  { label: string; textClass: string; dotClass: string }
> = {
  'inscricoes-abertas': {
    label: 'Inscrições abertas',
    textClass: 'text-ok',
    dotClass: 'bg-ok',
  },
  'em-breve': {
    label: 'Previsão',
    textClass: 'text-warn',
    dotClass: 'bg-warn',
  },
  esgotada: {
    label: 'Vagas esgotadas',
    textClass: 'text-danger',
    dotClass: 'bg-danger',
  },
  encerrada: {
    label: 'Inscrições encerradas',
    textClass: 'text-ink-muted',
    dotClass: 'bg-ink-muted',
  },
};

export const MODALIDADE_META: Record<CorridaData['modalidade'], { label: string }> = {
  rua: { label: 'Corrida de rua' },
  trail: { label: 'Trail run' },
  noturna: { label: 'Noturna' },
  triathlon: { label: 'Triathlon' },
  obstaculos: { label: 'Obstáculos' },
  kids: { label: 'Kids' },
};

function formatTimeForCalendar(dateStr: string, horario?: string, addHours = 0): string {
  const { year, month, day } = parseDateParts(dateStr);
  const [rawH, rawM] = (horario || '06:00').split(':').map(Number);
  const h = Number.isFinite(rawH) ? rawH : 6;
  const m = Number.isFinite(rawM) ? rawM : 0;

  // Petrolina, Juazeiro e Sobradinho estão em UTC-3 (sem horário de verão)
  const utcDate = new Date(Date.UTC(year, month - 1, day, h + 3 + addHours, m, 0));
  const y = utcDate.getUTCFullYear();
  const mo = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
  const da = String(utcDate.getUTCDate()).padStart(2, '0');
  const ho = String(utcDate.getUTCHours()).padStart(2, '0');
  const mi = String(utcDate.getUTCMinutes()).padStart(2, '0');
  return `${y}${mo}${da}T${ho}${mi}00Z`;
}

export function buildGoogleCalendarUrl(corrida: CorridaData, pageUrl: string): string | null {
  if (!corrida.data) return null;
  const start = formatTimeForCalendar(corrida.data, corrida.horario, 0);
  const end = formatTimeForCalendar(corrida.data, corrida.horario, 3);
  const details = [
    corrida.resumo,
    '',
    `Percursos: ${corrida.distancias.join(', ')}`,
    `Organização: ${corrida.organizador}`,
    corrida.linkInscricao ? `Inscrições: ${corrida.linkInscricao}` : '',
    `Detalhes no Corre Vale: ${pageUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: corrida.nome,
    dates: `${start}/${end}`,
    location: formatLocationClean(corrida),
    details,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function buildVEventLines(corrida: CorridaData, pageUrl: string, dtStamp: string): string[] {
  if (!corrida.data) return [];
  const dtStart = formatTimeForCalendar(corrida.data, corrida.horario, 0);
  const dtEnd = formatTimeForCalendar(corrida.data, corrida.horario, 3);
  const description = [
    corrida.resumo,
    `Percursos: ${corrida.distancias.join(', ')}`,
    corrida.linkInscricao ? `Inscrição oficial: ${corrida.linkInscricao}` : '',
    `Página da prova: ${pageUrl}`,
  ]
    .filter(Boolean)
    .join('\n');

  return [
    'BEGIN:VEVENT',
    `UID:${corrida.id}@correvale`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(corrida.nome)}`,
    `LOCATION:${escapeIcsText(formatLocationClean(corrida))}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${pageUrl}`,
    'END:VEVENT',
  ];
}

export function buildIcsContent(corrida: CorridaData, pageUrl: string): string {
  if (!corrida.data) return '';
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Corre Vale//Calendario de Corridas//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    ...buildVEventLines(corrida, pageUrl, now),
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildIcsEventsBody(
  corridas: CorridaData[],
  getPageUrl: (id: string) => string,
  calendarName = 'Corre Vale 2027'
): string {
  const now = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const events = corridas.flatMap((c) => buildVEventLines(c, getPageUrl(c.id), now));
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Corre Vale//Calendario de Corridas//PT-BR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeIcsText(calendarName)}`,
    'X-WR-TIMEZONE:America/Recife',
    ...events,
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildWhatsAppShareUrl(corrida: CorridaData, pageUrl: string): string {
  const dateLine = corrida.data
    ? `Data: ${formatDateFull(corrida.data)}${corrida.horario ? ` às ${corrida.horario}` : ''}`
    : `Previsão: ${getMonthLabel(corrida.mes)} (dia a confirmar)`;

  const lines = [
    `*${corrida.nome}*`,
    dateLine,
    `Local: ${formatLocationClean(corrida)}`,
    `Percursos: ${corrida.distancias.join(' · ')}`,
    '',
    `Confira detalhes no Corre Vale:`,
    pageUrl,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
}
