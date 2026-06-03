import { Link } from 'react-router-dom'

export default function FloatingActionButton() {
  return (
    <Link
      to="/identify"
      aria-label="꽃 사진 추가"
      className="fixed bottom-toss-6 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-toss-surface-raised text-2xl font-light text-white shadow-lg transition-[filter,transform] duration-instant hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:scale-95 right-[max(1.5rem,calc(50%-203px))]"
    >
      +
    </Link>
  )
}
