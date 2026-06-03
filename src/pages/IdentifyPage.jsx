import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { v4 as uuidv4 } from 'uuid'
import Button from '../components/Button'
import {
  addPhotoToFlower,
  findFlowerByName,
  saveFlower,
} from '../lib/db'
import { fileToDataUrl, identifyFlower } from '../lib/plantId'

export default function IdentifyPage() {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [identifying, setIdentifying] = useState(false)
  const [saving, setSaving] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [duplicate, setDuplicate] = useState(null)

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setResult(null)
    setDuplicate(null)

    try {
      const dataUrl = await fileToDataUrl(file)
      setPreview(dataUrl)
    } catch {
      setError('이미지를 불러오지 못했습니다.')
    }
  }

  async function handleIdentify() {
    if (!preview) return

    setIdentifying(true)
    setError(null)
    setResult(null)
    setDuplicate(null)

    try {
      const identification = await identifyFlower(preview)
      setResult(identification)

      const existing = await findFlowerByName(identification.name)
      if (existing) {
        setDuplicate(existing)
      }
    } catch (err) {
      setError(err.message || '식별 중 오류가 발생했습니다.')
    } finally {
      setIdentifying(false)
    }
  }

  async function saveAsNew() {
    if (!preview || !result) return

    setSaving(true)
    setError(null)

    try {
      const flower = {
        id: uuidv4(),
        name: result.name,
        photos: [
          {
            id: uuidv4(),
            dataUrl: preview,
            addedAt: new Date().toISOString(),
          },
        ],
        firstSeenAt: new Date().toISOString(),
        confidence: result.confidence,
      }
      await saveFlower(flower)
      navigate(`/flower/${flower.id}`, { replace: true })
    } catch {
      setError('저장에 실패했습니다.')
    } finally {
      setSaving(false)
    }
  }

  async function addPhotoOnly() {
    if (!preview || !duplicate) return

    setSaving(true)
    setError(null)

    try {
      await addPhotoToFlower(duplicate.id, {
        id: uuidv4(),
        dataUrl: preview,
        addedAt: new Date().toISOString(),
      })
      navigate(`/flower/${duplicate.id}`, { replace: true })
    } catch {
      setError('사진 추가에 실패했습니다.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col px-toss-5 pt-toss-6">
      <header className="mb-toss-6 flex items-center gap-toss-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-toss-xs px-toss-3 py-toss-2 text-toss-secondary transition-colors duration-instant hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:bg-black/10"
          aria-label="뒤로 가기"
        >
          ←
        </button>
        <h1 className="text-toss-lg font-bold text-toss-primary">꽃 식별</h1>
      </header>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={handleFileChange}
        aria-label="꽃 사진 선택"
      />

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden rounded-toss-sm bg-toss-surface-muted shadow-toss transition-colors duration-instant hover:bg-gray-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-toss-surface-raised active:bg-gray-100"
      >
        {preview ? (
          <img
            src={preview}
            alt="선택한 꽃 사진 미리보기"
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <span className="text-4xl" aria-hidden="true">
              📷
            </span>
            <span className="mt-toss-4 text-toss-secondary">촬영하거나 사진 선택</span>
          </>
        )}
      </button>

      {error && (
        <p className="mt-toss-5 rounded-toss-sm bg-red-50 px-toss-5 py-toss-4 text-toss-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <div className="mt-toss-6 flex flex-col gap-toss-4">
        <Button
          onClick={handleIdentify}
          disabled={!preview}
          loading={identifying}
          className="w-full"
        >
          이 꽃 식별하기
        </Button>

        {result && (
          <section
            className="rounded-toss-sm bg-toss-surface-muted p-toss-5 shadow-toss"
            aria-live="polite"
          >
            <p className="text-toss-xs text-toss-tertiary">식별 결과</p>
            <p className="mt-toss-2 text-toss-xl font-bold text-toss-primary">{result.name}</p>
            <p className="mt-toss-1 text-toss-secondary">신뢰도 {result.confidence}%</p>

            {duplicate ? (
              <div className="mt-toss-6 flex flex-col gap-toss-4">
                <p className="text-toss-sm text-toss-secondary">
                  이미 발견한 꽃이에요! 사진만 추가할까요?
                </p>
                <Button onClick={addPhotoOnly} loading={saving} className="w-full">
                  사진만 추가
                </Button>
                <Button
                  variant="secondary"
                  onClick={saveAsNew}
                  loading={saving}
                  disabled={saving}
                  className="w-full"
                >
                  새 항목으로 저장
                </Button>
              </div>
            ) : (
              <Button
                onClick={saveAsNew}
                loading={saving}
                className="mt-toss-6 w-full"
              >
                도감에 저장
              </Button>
            )}
          </section>
        )}
      </div>
    </div>
  )
}
