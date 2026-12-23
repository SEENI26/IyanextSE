// Two light measures against copying the website. Browsers, search engines and AI crawlers are
// not affected.
//
// 1. Website-copying tools that name themselves in their user agent (HTTrack, Wget, WebCopier and
//    similar) are refused with 403. Someone determined can change the user agent; this stops the
//    tools as they come out of the box, which is how most casual copies are made.
// 2. Bursts of requests are logged, not blocked, so unusual traffic shows up in the runtime logs.
//    Nobody is blocked by IP address: behind Hostinger's CDN several visitors can reach the app
//    from the same address, and blocking that address would lock out real visitors.

const COPIERS = /(httrack|webcopier|webzip|teleport ?pro|sitesnagger|sitesucker|offline ?explorer|webreaper|webstripper|webwhacker|website ?extractor|website ?quester|blackwidow|go!zilla|pagesaver|grab-site|wpull|cyotek|wget)/i;
const LOOPBACK = /^(::1|127\.|::ffff:127\.)/;

const WINDOW_MS = 60 * 1000;
const BURST = 120; // requests per minute from one address before it is logged
let windowStart = Date.now();
const counts = new Map();

export function trafficGuard(req, res, next) {
  const ua = String(req.get('user-agent') || '');
  const ip = String(req.ip || '');

  // Health checks from the server itself are never refused.
  if (COPIERS.test(ua) && !LOOPBACK.test(ip)) {
    console.warn(`[traffic] refused copying tool ${ip} "${ua.slice(0, 120)}" ${req.method} ${req.path}`);
    return res
      .status(403)
      .type('text')
      .send('Automated copying of this website is not permitted. See https://iyanext.com/terms-of-service');
  }

  const now = Date.now();
  if (now - windowStart > WINDOW_MS) {
    counts.clear();
    windowStart = now;
  }
  const n = (counts.get(ip) || 0) + 1;
  counts.set(ip, n);
  if (n === BURST) console.warn(`[traffic] ${BURST} requests in a minute from ${ip} "${ua.slice(0, 120)}", last ${req.method} ${req.path}`);

  return next();
}
