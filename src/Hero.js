import { Search, Calendar, Users, MapPin } from "lucide-react"

export function Hero() {
  return (
    <div className="relative h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1744782996368-dc5b7e697f4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzc1MTQ1Mjk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury hotel interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl text-white mb-4 tracking-tight">
            Discover Your Perfect Stay
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Premium hotels and resorts around the world, handpicked for your
            comfort
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Destination */}
            <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors cursor-pointer">
              <MapPin className="w-5 h-5 text-gray-500" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Destination
                </label>
                <input
                  type="text"
                  placeholder="Where to?"
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Check In */}
            <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors cursor-pointer">
              <Calendar className="w-5 h-5 text-gray-500" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Check In
                </label>
                <input
                  type="text"
                  placeholder="Add date"
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors cursor-pointer">
              <Calendar className="w-5 h-5 text-gray-500" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Check Out
                </label>
                <input
                  type="text"
                  placeholder="Add date"
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Guests */}
            <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl hover:border-gray-400 transition-colors cursor-pointer">
              <Users className="w-5 h-5 text-gray-500" />
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">
                  Guests
                </label>
                <input
                  type="text"
                  placeholder="2 guests"
                  className="w-full bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Search Button */}
          <button className="w-full mt-6 bg-gray-900 text-white py-4 rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center gap-2">
            <Search className="w-5 h-5" />
            <span>Search Hotels</span>
          </button>
        </div>
      </div>
    </div>
  )
}
