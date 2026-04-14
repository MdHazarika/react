import { Star, MapPin } from "lucide-react"
import { ImageWithFallback } from "./figma/ImageWithFallback"

export function HotelCard({
  name,
  location,
  rating,
  reviews,
  price,
  imageUrl
}) {
  return (
    <div className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <div className="relative overflow-hidden aspect-[4/3]">
        <ImageWithFallback
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg mb-1 text-gray-900">{name}</h3>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{location}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-gray-900 text-white px-2 py-1 rounded-lg">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm">{rating}</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="text-sm text-gray-600">
            {reviews.toLocaleString()} reviews
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">From</div>
            <div className="text-xl text-gray-900">${price}</div>
            <div className="text-xs text-gray-500">per night</div>
          </div>
        </div>
      </div>
    </div>
  )
}
