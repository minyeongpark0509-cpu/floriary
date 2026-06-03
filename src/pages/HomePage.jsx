import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import FlowerCard from '../components/FlowerCard'
import FloatingActionButton from '../components/FloatingActionButton'
import Spinner from '../components/Spinner'
import { getAllFlowers } from '../lib/db'

const FEATURES = [
  { icon: '🔍', title: '꽃 이름 바로 알기' },
  { icon: '📖', title: '도감에 모으기' },
  { icon: '📅', title: '날짜 기록' },
]

export default function HomePage() {
  const [flowers, setFlowers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getAllFlowers()
      .then(setFlowers)
      .catch(() => setError('도감을 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [])

  const isEmpty = !loading && !error && flowers.length === 0

  return (
    <div className="relative min-h-dvh px-toss-5 pt-toss-6">
      <header className="mb-toss-6">
        <h1 className="text-toss-xl font-bold text-toss-primary">꽃 도감</h1>
        <p className="mt-toss-2 text-toss-secondary">발견한 꽃을 모아보세요</p>
      </header>

      {loading && (
        <div className="flex justify-center py-20" role="status" aria-live="polite">
          <Spinner size={32} className="text-toss-surface-raised" />
          <span className="sr-only">불러오는 중</span>
        </div>
      )}

      {error && (
        <p
          className="rounded-toss-sm bg-red-50 px-toss-5 py-toss-4 text-toss-sm text-red-600"
          role="alert"
        >
          {error}
        </p>
      )}

      {isEmpty && (
        <div className="flex flex-col items-center pb-toss-6">
          <div className="mb-toss-6 flex h-28 w-28 items-center justify-center rounded-full bg-toss-surface-raised/10">
            <span className="text-5xl" aria-hidden="true">
              🌸
            </span>
          </div>

          <h2 className="text-center text-toss-lg font-bold text-toss-primary">
            아직 발견한 꽃이 없어요
          </h2>
          <p className="mt-toss-3 max-w-[280px] text-center text-toss-secondary">
            산책하다 예쁜 꽃을 만나면 사진을 찍어 이름을 알아보세요
          </p>

          <Link
            to="/identify"
            className="mt-toss-6 inline-flex w-full max-w-[320px] items-center justify-center gap-toss-4 rounded-toss-sm bg-toss-surface-raised px-toss-6 py-toss-5 text-toss-sm font-semibold text-white transition-[filter,transform] duration-instant hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:scale-[0.99]"
          >
            <CameraIcon />
            꽃 찾아보기
          </Link>

          <ul className="mt-toss-6 grid w-full grid-cols-3 gap-toss-4">
            {FEATURES.map((feature) => (
              <li
                key={feature.title}
                className="flex flex-col items-center rounded-toss-sm bg-toss-surface-muted px-toss-3 py-toss-5 text-center shadow-toss"
              >
                <span className="text-xl" aria-hidden="true">
                  {feature.icon}
                </span>
                <span className="mt-toss-3 text-toss-xs font-semibold leading-snug text-toss-primary">
                  {feature.title}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {!loading && !error && flowers.length > 0 && (
        <ul className="grid grid-cols-2 gap-toss-5 pb-24">
          {flowers.map((flower) => (
            <li key={flower.id}>
              <FlowerCard flower={flower} />
            </li>
          ))}
        </ul>
      )}

      {!isEmpty && <FloatingActionButton />}
    </div>
  )
}

function CameraIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  )
}
