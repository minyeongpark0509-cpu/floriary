import { useEffect, useState } from 'react'
import FlowerCard from '../components/FlowerCard'
import FloatingActionButton from '../components/FloatingActionButton'
import Spinner from '../components/Spinner'
import { getAllFlowers } from '../lib/db'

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
        <p className="rounded-toss-sm bg-red-50 px-toss-5 py-toss-4 text-toss-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && flowers.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-toss-lg font-semibold text-toss-primary">아직 발견한 꽃이 없어요</p>
          <p className="mt-toss-3 text-toss-secondary">
            우하단 + 버튼으로
            <br />
            첫 꽃을 등록해보세요
          </p>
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

      <FloatingActionButton />
    </div>
  )
}
