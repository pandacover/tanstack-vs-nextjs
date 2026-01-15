import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getImageById, getImageUrl } from "../../lib/picsum";

interface ImageDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ImageDetailPage({ params }: ImageDetailPageProps) {
  const { id } = await params;
  const image = await getImageById(id);

  if (!image) {
    notFound();
  }

  const imageUrl = getImageUrl(image.id, 1200, 800);

  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-black py-8">
      <div className="container mx-auto px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 mb-6 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-zinc-50 transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
            />
          </svg>
          Back to Gallery
        </Link>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-zinc-900 rounded-lg overflow-hidden shadow-lg">
            <div className="relative aspect-[3/2] w-full">
              <Image
                src={imageUrl}
                alt={`Image by ${image.author}`}
                fill
                className="object-contain"
                priority
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
            <div className="p-6 border-t border-zinc-200 dark:border-zinc-800">
              <h2 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                {image.author}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Dimensions: {image.width} × {image.height}px
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

