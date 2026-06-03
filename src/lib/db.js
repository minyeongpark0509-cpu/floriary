const DB_NAME = 'flower_diary'
const STORE_NAME = 'flowers'
const DB_VERSION = 1

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onerror = () => reject(request.error)
    request.onsuccess = () => resolve(request.result)

    request.onupgradeneeded = (event) => {
      const db = event.target.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }
  })
}

function withStore(mode, callback) {
  return openDB().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, mode)
        const store = tx.objectStore(STORE_NAME)
        const result = callback(store, tx)
        tx.oncomplete = () => resolve(result)
        tx.onerror = () => reject(tx.error)
      }),
  )
}

export function getAllFlowers() {
  return withStore('readonly', (store) => {
    return new Promise((resolve, reject) => {
      const request = store.getAll()
      request.onsuccess = () => {
        const flowers = (request.result ?? []).sort(
          (a, b) => new Date(b.firstSeenAt) - new Date(a.firstSeenAt),
        )
        resolve(flowers)
      }
      request.onerror = () => reject(request.error)
    })
  })
}

export function getFlowerById(id) {
  return withStore('readonly', (store) => {
    return new Promise((resolve, reject) => {
      const request = store.get(id)
      request.onsuccess = () => resolve(request.result ?? null)
      request.onerror = () => reject(request.error)
    })
  })
}

export function findFlowerByName(name) {
  const normalized = name.trim().toLowerCase()
  return getAllFlowers().then((flowers) =>
    flowers.find((f) => f.name.trim().toLowerCase() === normalized),
  )
}

export function saveFlower(flower) {
  return withStore('readwrite', (store) => {
    store.put(flower)
  })
}

export function deleteFlower(id) {
  return withStore('readwrite', (store) => {
    store.delete(id)
  })
}

export function addPhotoToFlower(flowerId, photo) {
  return getFlowerById(flowerId).then((flower) => {
    if (!flower) throw new Error('꽃을 찾을 수 없습니다.')
    const updated = {
      ...flower,
      photos: [...flower.photos, photo],
    }
    return saveFlower(updated).then(() => updated)
  })
}

export function removePhotoFromFlower(flowerId, photoId) {
  return getFlowerById(flowerId).then((flower) => {
    if (!flower) throw new Error('꽃을 찾을 수 없습니다.')
    const updated = {
      ...flower,
      photos: flower.photos.filter((p) => p.id !== photoId),
    }
    return saveFlower(updated).then(() => updated)
  })
}
