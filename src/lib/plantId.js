const PLANT_ID_ENDPOINT = 'https://api.plant.id/v3/identification'
const KPNI_SCNM_SEARCH_ENDPOINT =
  'https://apis.data.go.kr/1400119/KpniService/scnmSearch'

const debug = import.meta.env.DEV

/** plantGnrlNm에서 작은따옴표 이후 품종명 제거 (예: "미국산수유 '골든 글로리'" → "미국산수유") */
function normalizePlantGnrlNm(raw) {
  const trimmed = raw?.trim()
  if (!trimmed) return null
  const base = trimmed.split("'")[0].trim()
  return base || null
}

/**
 * 국립수목원 KpniService(scnmSearch)로 학명(reqScnm)에 대한 한국어 이름(plantGnrlNm)을 조회합니다.
 */
async function fetchKoreanPlantName(scientificName) {
  const serviceKey = import.meta.env.VITE_NATURE_API_KEY
  if (!serviceKey?.trim() || !scientificName?.trim()) {
    return null
  }

  const url = new URL(KPNI_SCNM_SEARCH_ENDPOINT)
  url.searchParams.set('serviceKey', serviceKey)
  url.searchParams.set('reqScnm', scientificName.trim())
  url.searchParams.set('numOfRows', '1')
  url.searchParams.set('pageNo', '1')

  try {
    const requestUrl = url.toString()
    if (debug) console.log('[KpniAPI] request url:', requestUrl)
    console.log('요청 URL:', requestUrl)

    const response = await fetch(requestUrl)
    if (!response.ok) return null

    const xmlText = await response.text()
    if (debug) console.log('[KpniAPI] response xml:', xmlText)
    if (!xmlText) return null

    const xml = new DOMParser().parseFromString(xmlText, 'application/xml')
    if (xml.querySelector('parsererror')) return null

    const plantGnrlNm = xml.querySelector('plantGnrlNm')?.textContent
    return normalizePlantGnrlNm(plantGnrlNm)
  } catch (e) {
    if (debug) console.error('[KpniAPI] error:', e)
    return null
  }
}

/**
 * Plant.id API로 학명을 찾고, 학명으로 한국어 이름을 조회합니다.
 * // TODO: Claude API로 교체 가능
 */
export async function identifyFlower(imageDataUrl) {
  const apiKey = import.meta.env.VITE_PLANT_ID_API_KEY
  if (!apiKey) {
    throw new Error('API 키가 설정되지 않았습니다. .env 파일을 확인해주세요.')
  }

  if (debug) console.log('[Plant.id] calling identify api...')
  let response
  try {
    response = await fetch(PLANT_ID_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Api-Key': apiKey,
      },
      body: JSON.stringify({
        images: [imageDataUrl],
      }),
    })
  } catch (e) {
    if (debug) console.error('[Plant.id] fetch error:', e)
    throw new Error('Plant.id API 호출에 실패했습니다.')
  }

  if (debug) console.log('[Plant.id] response status:', response.status)
  if (!response.ok) {
    const message = await response.text().catch(() => '')
    if (debug) console.error('[Plant.id] error body:', message)
    throw new Error(
      message || `이름 찾기 요청에 실패했습니다. (${response.status})`,
    )
  }

  const data = await response.json()
  const suggestion = data?.result?.classification?.suggestions?.[0]

  if (!suggestion) {
    throw new Error('꽃 이름을 찾지 못했습니다. 다른 각도의 사진을 시도해주세요.')
  }

  const scientificName = suggestion.name?.trim() ?? ''
  if (debug) console.log('[Plant.id] scientificName:', scientificName)
  const koreanName = await fetchKoreanPlantName(scientificName)
  const name = koreanName ?? (scientificName || '알 수 없는 꽃')
  const confidence = Math.round((suggestion.probability ?? 0) * 100)

  return { name, scientificName, confidence, raw: data }
}

export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
