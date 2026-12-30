// Cloudflare Worker to block bot/scanner traffic
const BLOCKED_PATHS = [
  '/wp-admin',
  '/wp-login.php',
  '/wp-content',
  '/admin',
  '/api',
  '/.env',
  '/config.php',
  '/.git',
  '/env',
  '/phpmyadmin',
  '/mysql',
  '/sql',
  '/xmlrpc.php',
];

const SUSPICIOUS_USER_AGENTS = [
  'sqlmap',
  'nikto',
  'nmap',
  'masscan',
  'zmap',
  'nessus',
  'openvas',
  'acunetix',
  'burp',
  'zap',
  'w3af',
  'hydra',
  'medusa',
  'john',
  'metasploit',
  'arachni',
  'skipfish',
  'wpscan',
];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.toLowerCase();
    const userAgent = request.headers.get('User-Agent')?.toLowerCase() || '';
    const country = request.cf?.country || '';

    // Block suspicious user agents
    for (const ua of SUSPICIOUS_USER_AGENTS) {
      if (userAgent.includes(ua)) {
        return new Response('Forbidden', { status: 403 });
      }
    }

    // Block common exploit paths
    for (const blockedPath of BLOCKED_PATHS) {
      if (path.includes(blockedPath)) {
        return new Response('Forbidden', { status: 403 });
      }
    }

    // Block excessive requests from Netherlands datacenters (adjust as needed)
    if (country === 'NL' && userAgent.includes('bot')) {
      return new Response('Forbidden', { status: 403 });
    }

    // Force HTTPS
    if (url.protocol === 'http:') {
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    // Fetch the actual content
    return fetch(request);
  },
};
