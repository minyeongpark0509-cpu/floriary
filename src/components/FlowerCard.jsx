import { Link } from 'react-router-dom'
import { getCoverPhoto } from '../lib/imageUtils'

export default function FlowerCard({ flower }) {
  const cover = getCoverPhoto(flower)

  return (
    <Link
      to={`/flower/${flower.id}`}
      className="group block overflow-hidden rounded-toss-sm bg-toss-surface-muted shadow-toss transition-shadow duration-instant hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:scale-[0.99]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-toss-bg-page">
        {cover ? (
          <img
            src={cover.dataUrl}
            alt={`${flower.name} 사진`}
            className="h-full w-full object-cover transition-transform duration-fast group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-toss-tertiary">
            사진 없음
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-toss-5 py-toss-4">
          <p className="text-toss-sm font-semibold text-white">{flower.name}</p>
          {flower.photos.length > 1 && (
            <p className="text-toss-xs text-white/80">{flower.photos.length}장</p>
          )}
        </div>
      </div>
    </Link>
  )
}
