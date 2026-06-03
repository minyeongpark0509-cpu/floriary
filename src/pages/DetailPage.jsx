import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import Button from '../components/Button'
import Spinner from '../components/Spinner'
import {
  addPhotoToFlower,
  deleteFlower,
  getFlowerById,
  removePhotoFromFlower,
} from '../lib/db'
import { fileToDataUrl } from '../lib/plantId'

export default function DetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [flower, setFlower] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)
  const [deletingId, setDeletingId] = useState(null)
  const longPressTimer = useRef(null)

  useEffect(() => {
    return () => {
      if (longPressTimer.current) clearTimeout(longPressTimer.current)
    }
  }, [])

  function startLongPress(photoId) {
    longPressTimer.current = setTimeout(() => {
      handleDeletePhoto(photoId)
    }, 600)
  }

  function cancelLongPress() {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current)
      longPressTimer.current = null
    }
  }

  useEffect(() => {
    getFlowerById(id)
      .then((data) => {
        if (!data) {
          setError('꽃을 찾을 수 없습니다.')
        } else {
          setFlower(data)
        }
      })
      .catch(() => setError('도감을 불러오지 못했습니다.'))
      .finally(() => setLoading(false))
  }, [id])

  async function handleAddPhoto(e) {
    const file = e.target.files?.[0]
    if (!file || !flower) return

    setSaving(true)
    setError(null)

    try {
      const dataUrl = await fileToDataUrl(file)
      const updated = await addPhotoToFlower(flower.id, {
        id: uuidv4(),
        dataUrl,
        addedAt: new Date().toISOString(),
      })
      setFlower(updated)
    } catch {
      setError('사진 추가에 실패했습니다.')
    } finally {
      setSaving(false)
      if (inputRef.current) inputRef.current.value = ''
    }
  }

  async function handleDeletePhoto(photoId) {
    if (!flower || !window.confirm('이 사진을 삭제할까요?')) return

    setDeletingId(photoId)
    setError(null)

    try {
      const updated = await removePhotoFromFlower(flower.id, photoId)
      if (updated.photos.length === 0) {
        await deleteFlower(flower.id)
        navigate('/', { replace: true })
        return
      }
      setFlower(updated)
    } catch {
      setError('사진 삭제에 실패했습니다.')
    } finally {
      setDeletingId(null)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center" role="status">
        <Spinner size={32} className="text-toss-surface-raised" />
        <span className="sr-only">불러오는 중</span>
      </div>
    )
  }

  if (error && !flower) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-toss-5 px-toss-5">
        <p className="text-toss-secondary" role="alert">
          {error}
        </p>
        <Button variant="secondary" onClick={() => navigate('/')}>
          홈으로
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-dvh px-toss-5 pt-toss-6 pb-toss-6">
      <header className="mb-toss-6 flex items-start gap-toss-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-toss-xs px-toss-3 py-toss-2 text-toss-secondary transition-colors duration-instant hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:bg-black/10"
          aria-label="뒤로 가기"
        >
          ←
        </button>
        <div>
          <h1 className="text-toss-xl font-bold text-toss-primary">{flower.name}</h1>
          <p className="mt-toss-1 text-toss-secondary">
            일치율 {flower.confidence}% · {flower.photos.length}장
          </p>
        </div>
      </header>

      {error && (
        <p className="mb-toss-5 rounded-toss-sm bg-red-50 px-toss-5 py-toss-4 text-toss-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={handleAddPhoto}
        aria-label="사진 추가"
      />

      <Button
        variant="secondary"
        onClick={() => inputRef.current?.click()}
        loading={saving}
        className="mb-toss-6 w-full"
      >
        사진 추가
      </Button>

      <ul className="grid grid-cols-2 gap-toss-4">
        {[...flower.photos].reverse().map((photo) => (
          <li
            key={photo.id}
            className="group relative aspect-square overflow-hidden rounded-toss-sm shadow-toss"
            onTouchStart={() => startLongPress(photo.id)}
            onTouchEnd={cancelLongPress}
            onTouchMove={cancelLongPress}
            onMouseDown={() => startLongPress(photo.id)}
            onMouseUp={cancelLongPress}
            onMouseLeave={cancelLongPress}
          >
            <img
              src={photo.dataUrl}
              alt={`${flower.name} 사진`}
              className="h-full w-full object-cover select-none"
              draggable={false}
            />
            <button
              type="button"
              onClick={() => handleDeletePhoto(photo.id)}
              disabled={deletingId === photo.id}
              aria-label="사진 삭제"
              className="absolute right-toss-3 top-toss-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white opacity-0 transition-opacity duration-instant group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:bg-black/70 disabled:opacity-50"
            >
              {deletingId === photo.id ? (
                <Spinner size={16} />
              ) : (
                <span aria-hidden="true">×</span>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
