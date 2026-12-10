const idPattern = /^[A-Za-z0-9_-]{11}$/;
const youtubeHosts = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com', 'music.youtube.com']);
const privateHosts = new Set(['youtube-nocookie.com', 'www.youtube-nocookie.com']);

export function videoId(raw) {
  const value = raw.trim();
  if (idPattern.test(value)) return value;

  let url;
  try {
    url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
  } catch {
    return null;
  }
  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || url.port) return null;
  const [, route, segment, ...rest] = url.pathname.replace(/\/$/, '').split('/');
  let id;
  if (url.hostname === 'youtu.be' && !segment) {
    id = route;
  } else if (youtubeHosts.has(url.hostname) && route === 'watch' && !segment) {
    id = url.searchParams.get('v');
  } else if (rest.length === 0 && (
    (youtubeHosts.has(url.hostname) && ['embed', 'shorts', 'live'].includes(route)) ||
    (privateHosts.has(url.hostname) && route === 'embed')
  )) {
    id = segment;
  }
  return typeof id === 'string' && idPattern.test(id) ? id : null;
}

export function seconds(raw) {
  const value = raw.trim();
  if (!value) return null;
  if (!/^\d+(?::[0-5]\d){0,2}$/.test(value)) return NaN;
  const total = value.split(':').reduce((sum, part) => sum * 60 + Number(part), 0);
  return Number.isSafeInteger(total) ? total : NaN;
}

export function createLink(id, options) {
  const { format, start, end } = options;
  if (format !== 'embed') {
    const url = format === 'share' ? new URL(`https://youtu.be/${id}`) : new URL('https://www.youtube.com/watch');
    if (format === 'watch') url.searchParams.set('v', id);
    if (start !== null) url.searchParams.set('t', `${start}s`);
    return url.href;
  }

  const host = options.privateEmbed ? 'www.youtube-nocookie.com' : 'www.youtube.com';
  const url = new URL(`https://${host}/embed/${id}`);
  const params = url.searchParams;
  if (start !== null) params.set('start', start);
  if (end !== null) params.set('end', end);
  if (options.autoplay) params.set('autoplay', '1');
  if (options.autoplay || options.mute) params.set('mute', '1');
  if (options.loop) {
    params.set('loop', '1');
    params.set('playlist', id);
  }
  params.set('controls', options.showControls ? '1' : '0');
  if (options.inline) params.set('playsinline', '1');
  if (options.limitRelated) params.set('rel', '0');
  if (options.captions) params.set('cc_load_policy', '1');
  if (options.portugueseCaptions) params.set('cc_lang_pref', 'pt');
  if (options.noFullscreen) params.set('fs', '0');
  return url.href;
}
