import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildIcsEventsBody, sortCorridas } from '../../utils/corridas';
import { absoluteUrl } from '../../utils/url';

export const GET: APIRoute = async ({ site }) => {
  const corridas = sortCorridas(
    (await getCollection('corridas'))
      .map((entry) => entry.data)
      .filter((c) => Boolean(c.data && c.dataConfirmada))
  );

  const icsBody = buildIcsEventsBody(
    corridas,
    (id) => absoluteUrl(`/corridas/${id}/`, site),
    'Corre Vale 2027 — Petrolina, Juazeiro e Sobradinho'
  );

  return new Response(icsBody, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': 'attachment; filename="corre-vale-2027.ics"',
    },
  });
};
