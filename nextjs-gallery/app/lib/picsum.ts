export interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export async function getImages(limit: number = 30): Promise<PicsumImage[]> {
  try {
    const response = await fetch(
      `https://picsum.photos/v2/list?page=1&limit=${limit}`,
      {
        next: { revalidate: 3600 }, // Revalidate every hour
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch images");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching images:", error);
    throw error;
  }
}

export async function getImageById(id: string): Promise<PicsumImage | null> {
  try {
    const response = await fetch(`https://picsum.photos/id/${id}/info`, {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching image:", error);
    return null;
  }
}

export function getImageUrl(id: string, width: number, height: number): string {
  return `https://picsum.photos/id/${id}/${width}/${height}`;
}

