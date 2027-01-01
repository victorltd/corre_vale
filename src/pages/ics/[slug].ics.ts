import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildIcsContent } from '../../utils/corridas';
import { absoluteUrl } from '../../utils/url';

export async function getStaticPaths() {
  const corridas = await getCollection('corridas');
  return corridas
    .filter((entry) => Boolean(entry.data.data && entry.data.dataConfirmada))
    .map((entry) => ({
      params: { slug: entry.data.id },
      props: { corrida: entry.data },
    }));
}

export const GET: APIRoute = ({ props, site }) => {
  const corrida = props.corrida;
  const pageUrl = absoluteUrl(`/corridas/${corrida.id}/`, site);
  const icsBody = buildIcsContent(corrida, pageUrl);

  return new Response(icsBody, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${corrida.id}.ics"`,
    },
  });
};
