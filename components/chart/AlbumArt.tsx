import { getAlbumGradient, generateGradientCSS } from '@/lib/constants/colors'

interface AlbumArtProps {
  index: number
  title: string
  albumArtUrl?: string
}

export function AlbumArt({ index, title, albumArtUrl }: AlbumArtProps) {
  const gradient = getAlbumGradient(index)
  const initials = title.charAt(0).toUpperCase()

  if (albumArtUrl) {
    return (
      <div className="w-14 h-14 rounded-full flex-shrink-0 overflow-hidden">
        <img
          src={albumArtUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
    )
  }

  return (
    <div
      className="w-14 h-14 rounded-full flex-shrink-0 flex items-center justify-center text-xl text-white font-bold shadow-md"
      style={{ background: generateGradientCSS(gradient) }}
    >
      {initials}
    </div>
  )
}
