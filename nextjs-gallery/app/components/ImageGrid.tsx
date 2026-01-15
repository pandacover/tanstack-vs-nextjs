import { getImages } from "../lib/picsum";
import ImageCard from "./ImageCard";

export default async function ImageGrid() {
  const images = await getImages(30);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center text-zinc-900 dark:text-zinc-50">
        Image Gallery
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>
    </div>
  );
}

