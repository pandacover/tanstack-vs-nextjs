export interface PicsumImage {
  id: string
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

export interface ImageInfo {
  id: string
  author: string
  width: number
  height: number
  url: string
  download_url: string
}

/**
 * Fetches a list of images from Lorem Picsum API
 */
export async function getImages(
  page: number = 1,
  limit: number = 30,
): Promise<PicsumImage[]> {
  const response = await fetch(
    `https://picsum.photos/v2/list?page=${page}&limit=${limit}`,
  )
  if (!response.ok) {
    throw new Error('Failed to fetch images')
  }
  return response.json() as Promise<PicsumImage[]>
}

/**
 * Fetches information about a specific image by ID
 */
export async function getImageInfo(id: string): Promise<ImageInfo> {
  const response = await fetch(`https://picsum.photos/id/${id}/info`)
  if (!response.ok) {
    throw new Error(`Failed to fetch image info for id: ${id}`)
  }
  return response.json() as Promise<ImageInfo>
}

/**
 * Generates an image URL for a specific image ID with custom dimensions
 */
export function getImageUrl(id: string, width: number = 800, height: number = 600): string {
  return `https://picsum.photos/id/${id}/${width}/${height}`
}

