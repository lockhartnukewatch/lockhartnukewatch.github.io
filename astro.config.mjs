// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.lockhartnuke.watch',
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    // Legacy pre-project URLs: all content moved under the Oklo project
    // directory (/oklo/...). Static builds can't express a dynamic redirect
    // pattern whose destination has a different static prefix (the
    // destination is generated from the source's params at prerender time),
    // so each previously published URL is listed explicitly. New content is
    // published at the /oklo/... URLs directly and needs no redirect.
    '/updates/': '/oklo/updates/',
    '/updates/2026-05-08-did-anyone-ask/':
      '/oklo/updates/2026-05-08-did-anyone-ask/',
    '/updates/2026-05-11-our-response-to-oklo/':
      '/oklo/updates/2026-05-11-our-response-to-oklo/',
    '/updates/2026-05-25-oklo-latest-groves-press-release/':
      '/oklo/updates/2026-05-25-oklo-latest-groves-press-release/',
    '/updates/2026-11-16-groves-1-criticality/':
      '/oklo/updates/2026-11-16-groves-1-criticality/',
    '/updates/2026-11-16-oklo-groves-2-forge-lu-177/':
      '/oklo/updates/2026-11-16-oklo-groves-2-forge-lu-177/',
    '/updates/2026-11-19-oklo-isotope-supply-chain/':
      '/oklo/updates/2026-11-19-oklo-isotope-supply-chain/',
    // Retired slug for the retitled isotope supply chain article (both at
    // its old and its new base URL).
    '/updates/2026-11-19-oklo-actinide-yb-feedstock/':
      '/oklo/updates/2026-11-19-oklo-isotope-supply-chain/',
    '/oklo/updates/2026-11-19-oklo-actinide-yb-feedstock/':
      '/oklo/updates/2026-11-19-oklo-isotope-supply-chain/',
    '/updates/2026-11-22-groves-2-forge-what-kind-of-reactor-is-it-and-is-it-safe/':
      '/oklo/updates/2026-11-22-groves-2-forge-what-kind-of-reactor-is-it-and-is-it-safe/',
    '/updates/2026-11-23-how-an-isotope-production-facility-should-run/':
      '/oklo/updates/2026-11-23-how-an-isotope-production-facility-should-run/',
    '/topics/': '/oklo/topics/',
    '/topics/00-foia-requests/': '/oklo/topics/00-foia-requests/',
    '/archive/': '/oklo/archive/',
    '/archive/00-foia-requests/': '/oklo/archive/00-foia-requests/',
    '/archive/10-vipr-reactor/': '/oklo/archive/10-vipr-reactor/',
    '/archive/20-waste-tritium/': '/oklo/archive/20-waste-tritium/',
    '/archive/21-waste-plutonium/': '/oklo/archive/21-waste-plutonium/',
    '/archive/50-significant-reactor-events/':
      '/oklo/archive/50-significant-reactor-events/',
  },
});
