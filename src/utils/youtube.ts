const VIDEO_ID = /^[\w-]{11}$/

/**
 * Obtiene el id de un video a partir de un link de YouTube.
 * Acepta youtu.be/ID, youtube.com/watch?v=ID, /embed/ID y /shorts/ID.
 * Devuelve null si el link no es de YouTube o no tiene un id válido.
 */
export function getYouTubeId(url: string): string | null {
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return null
  }

  const host = parsed.hostname.replace(/^(www\.|m\.)/, '')
  let id: string | null = null

  if (host === 'youtu.be') {
    id = parsed.pathname.slice(1)
  } else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [, kind, value] = parsed.pathname.split('/')
    id = kind === 'watch' ? parsed.searchParams.get('v') : kind === 'embed' || kind === 'shorts' ? value : null
  }

  return id && VIDEO_ID.test(id) ? id : null
}

/** Link para insertar el video: sin cookies hasta reproducir y con subtítulos activados. */
export function getYouTubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?cc_load_policy=1&rel=0`
}
