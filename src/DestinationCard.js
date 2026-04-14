
export function DestinationCard({ name, country, properties, imageUrl }) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-4">
        <img
          src={imageUrl}
          alt={`${name}, ${country}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-2xl mb-1">{name}</h3>
          <p className="text-white/80">{country}</p>
          <p className="text-sm text-white/70 mt-2">{properties} properties</p>
        </div>
      </div>
    </div>
  )
}

