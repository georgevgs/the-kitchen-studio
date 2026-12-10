import type { APIRoute } from 'astro';
import { getSignageManifest } from '~/lib/signage';

export const GET: APIRoute = async () => {
  const manifest = await getSignageManifest();

  return new Response(JSON.stringify({ version: manifest.version }), {
    headers: { 'Content-Type': 'application/json' },
  });
};
