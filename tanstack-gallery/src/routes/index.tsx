import { createFileRoute, Link } from '@tanstack/react-router'
import { getImages, getImageUrl } from '@/services/imageService'

export const Route = createFileRoute('/')({
  component: GalleryComponent,
  loader: async () => {
    const images = await getImages(1, 30)
    return { images }
  },
})

function GalleryComponent() {
  const { images } = Route.useLoaderData()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 text-center">
          Image Gallery
        </h1>
        
        {images.length === 0 ? (
          <div className="text-center text-gray-400 py-12">
            <p>No images found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image) => (
              <Link
                key={image.id}
                to="/$imageId"
                params={{ imageId: image.id }}
                className="group relative overflow-hidden rounded-lg bg-slate-800 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <div className="aspect-square relative">
                  <img
                    src={getImageUrl(image.id, 400, 400)}
                    alt={`Image by ${image.author}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-3">
                  <p className="text-white text-sm font-medium truncate">
                    {image.author}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {image.width} × {image.height}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
