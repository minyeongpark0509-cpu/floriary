export function getCoverPhoto(flower) {
  if (!flower?.photos?.length) return null
  return flower.photos[flower.photos.length - 1]
}
