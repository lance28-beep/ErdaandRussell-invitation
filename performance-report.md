## Performance Audit (local)

Current build (Next.js 15):
- First Load JS shared by all: ~101 kB
- Home (`/`): ~219 kB first load (includes shared)
- Dashboard (`/dashboard`): ~110 kB first load

Automated Lighthouse runs could not execute locally in this WSL/Chrome environment (Chrome connection failures). CI and scripts are provided to run the same checks reliably in a headless environment. See `lighthouserc.json`, `scripts/run-audits.sh`, and `pnpm perf:audit`.

Biggest opportunities observed from code and build output:
- Large visual/background effects (WebGL `Silk`) render on initial load. Likely increases main thread work and GPU time on mobile.
- Images were previously unoptimized via Next Image. Fixed (now optimized) to reduce bytes.
- Missing resource hints for fonts/analytics. Added preconnect/dns-prefetch.
- Static assets caching headers added for `_next/static/*` and common image types.

Prioritized fixes applied (low-risk):
1) Enable Next/Image optimization and responsive sizes
   - Files: `next.config.mjs`
   - Expectation: reduce image bytes (100s of KB on mobile galleries depending on content)

2) Add resource hints for fonts/analytics
   - Files: `app/layout.tsx`
   - Expectation: shave ~50-150ms on initial font/analytics connections on cold loads

3) Feature-flag and conditionally disable WebGL `Silk` on small screens and reduced-motion
   - Files: `app/page.tsx`
   - Expectation: improve FCP/LCP and TTI on mobile by avoiding heavy background work (~0.5-1.5s on low-end devices)

4) Add long-term caching headers for static assets
   - Files: `next.config.mjs`
   - Expectation: improved repeat visit speed; lower network usage

Tooling added:
- Lighthouse CI configuration (`lighthouserc.json`) with budgets/assertions
- Bundle analyzer via `@next/bundle-analyzer` (use `pnpm analyze`)
- `pnpm perf:audit` to build, run, and collect Lighthouse reports

Next steps (medium risk, not auto-applied):
- Audit heavy dependencies used on `/` (three/ogl/gsap) and lazy-load behind interaction; move to routes where needed.
- Ensure galleries use `next/image` everywhere with proper `sizes` and modern formats (WebP/AVIF). A script exists to convert to WebP.
- Consider deferring Vercel analytics to idle or after load if metrics allow.


