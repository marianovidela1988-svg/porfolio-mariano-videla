import { isPending } from '../data/completar'
import { getYouTubeEmbedUrl, getYouTubeId } from '../utils/youtube'
import { OnAirBadge } from './OnAirBadge'

type VideoFrameProps = {
  url: string
  title: string
  /** Marco de monitor de emisión, con el indicador "AL AIRE". */
  live?: boolean
}

/** Video de YouTube en formato 16:9. Si falta el link, muestra el marcador COMPLETAR. */
export function VideoFrame({ url, title, live = false }: VideoFrameProps) {
  const id = isPending(url) ? null : getYouTubeId(url)

  const screen = (
    <div className="aspect-video overflow-hidden rounded-md bg-gray-900">
      {id ? (
        <iframe
          className="size-full"
          src={getYouTubeEmbedUrl(id)}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <div className="flex size-full items-center justify-center p-6 text-center text-sm font-semibold text-gray-300">
          {isPending(url) ? 'COMPLETAR: link del video de demostración' : 'El link del video no es un link válido de YouTube.'}
        </div>
      )}
    </div>
  )

  if (!live) return screen

  // Monitor de emisión: igual en los dos temas, con una barra superior y el indicador "AL AIRE".
  return (
    <figure className="rounded-xl bg-gray-950 p-2 shadow-lg ring-1 ring-gray-800 sm:p-3">
      <div className="flex items-center justify-between gap-4 px-1 pb-2 sm:pb-3">
        <OnAirBadge />
        <span className="text-xs font-semibold tracking-widest text-gray-400 uppercase">Demostración</span>
      </div>
      {screen}
    </figure>
  )
}
