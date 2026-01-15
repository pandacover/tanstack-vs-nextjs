import Image from "next/image";
import Link from "next/link";
import type { PicsumImage } from "../lib/picsum";

interface ImageCardProps {
  image: PicsumImage;
}

export default function ImageCard({ image }: ImageCardProps) {
  const imageUrl = `https://picsum.photos/id/${image.id}/400/300`;

  return (
    <Link
      href={`/image/${image.id}`}
      className="group relative block overflow-hidden rounded-lg bg-zinc-100 dark:bg-zinc-900 transition-transform duration-300 hover:scale-105 hover:shadow-lg"
    >
      <div className="aspect-[4/3] relative">
        <Image
          src={imageUrl}
          alt={`Image by ${image.author}`}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-90"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <p className="text-sm font-medium truncate">{image.author}</p>
          <p className="text-xs text-white/80">
            {image.width} × {image.height}
          </p>
        </div>
      </div>
    </Link>
  );
}

