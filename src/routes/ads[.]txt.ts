import { createFileRoute } from '@tanstack/react-router';

import { ADSENSE_ADS_TXT_URL } from '@/config/adsense';

function redirectAdsTxt() {
  return new Response(null, {
    status: 302,
    headers: {
      Location: ADSENSE_ADS_TXT_URL,
      'Cache-Control': 'no-cache',
    },
  });
}

export const Route = createFileRoute('/ads.txt')({
  server: {
    handlers: {
      GET: redirectAdsTxt,
      HEAD: redirectAdsTxt,
    },
  },
});
