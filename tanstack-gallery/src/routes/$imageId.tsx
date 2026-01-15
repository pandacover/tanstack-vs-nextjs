import { createFileRoute, Link } from '@tanstack/react-router'
import { getImageInfo, getImageUrl } from '@/services/imageService'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/$imageId')({
  component: ImageDetailComponent,
  loader: async ({ params }) => {
    const imageInfo = await getImageInfo(params.imageId)
    return { imageInfo }
  },
})

function ImageDetailComponent() {
  const { imageInfo } = Route.useLoaderData()
  const { imageId } = Route.useParams()

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Gallery</span>
        </Link>

        <div className="bg-slate-800 border border-slate-700 rounded-lg overflow-hidden shadow-xl">
          <div className="relative">
            <img
              src={getImageUrl(imageId, 1200, 800)}
              alt={`Image by ${imageInfo.author}`}
              className="w-full h-auto"
            />
          </div>
          
          <div className="p-6">
            <h2 className="text-2xl font-bold text-white mb-4">
              Image Details
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center gap-4">
                <span className="text-gray-400 font-medium min-w-[100px]">Author:</span>
                <span className="text-white">{imageInfo.author}</span>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-gray-400 font-medium min-w-[100px]">Dimensions:</span>
                <span className="text-white">
                  {imageInfo.width} × {imageInfo.height} pixels
                </span>
              </div>
              
              <div className="flex items-center gap-4">
                <span className="text-gray-400 font-medium min-w-[100px]">ID:</span>
                <span className="text-white font-mono">{imageInfo.id}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <a
                href={imageInfo.download_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors shadow-lg shadow-cyan-500/50"
              >
                View Original
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
