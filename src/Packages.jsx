import React from "react";
import { ThreeDCardDemo } from "./components/ui/three-cards-demo";

const packages = [
  {
    title: "Classic Kashmir Tour",
    duration: "4 Days / 3 Nights",
    price: "₹12,999",
    originalPrice: "₹15,999",
    rating: 4.8,
    reviews: 124,
    places: ["Srinagar", "Dal Lake", "Mughal Gardens", "Gulmarg"],
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1170&auto=format&fit=crop",
    badge: "Popular"
  },
  {
    title: "Gulmarg Snow Adventure",
    duration: "3 Days / 2 Nights",
    price: "₹10,499",
    originalPrice: "₹12,999",
    rating: 4.9,
    reviews: 89,
    places: ["Gulmarg", "Gondola", "Kongdori Mountains"],
    image:
      "https://images.unsplash.com/photo-1649794759593-ad80231b7b7c?q=80&w=1170&auto=format&fit=crop",
    badge: "Adventure"
  },
  {
    title: "Tulip Festival Special",
    duration: "5 Days / 4 Nights",
    price: "₹15,999",
    originalPrice: "₹19,999",
    rating: 4.7,
    reviews: 156,
    places: ["Srinagar", "Tulip Garden", "Sonmarg", "Gulmarg", "Dal Lake"],
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a2FzaG1pcnxlbnwwfHwwfHx8MA%3D%3D",
    badge: "Seasonal"
  },
  {
    title: "Honeymoon Package",
    duration: "5 Days / 4 Nights",
    price: "₹18,499",
    originalPrice: "₹22,999",
    rating: 4.9,
    reviews: 203,
    places: ["Srinagar", "Pahalgam", "Gulmarg", "Dal Lake Houseboat"],
    image:
      "https://images.unsplash.com/photo-1648471745757-9037236cea03?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    badge: "Romantic"
  },
];

const Packages = () => {
  return (
    <div className="py-20 relative" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1627894485200-b92fb4353967?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      {/* Section Header */}
      <div className="relative z-10 text-center mb-16">
        <h2 className="text-5xl font-bold text-white mb-4">
          Our Kashmir Packages
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mb-4"></div>
        <p className="text-xl text-white/90 max-w-2xl mx-auto">Choose the perfect trip for your next adventure in paradise</p>
      </div>

      {/* Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 px-4 md:px-20">
        {packages.map((pkg, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition-all duration-500 border border-gray-100"
          >
            <div className="relative">
              <img
                src={pkg.image}
                alt={pkg.title}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                {pkg.badge}
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-2 rounded-lg text-sm font-bold shadow-lg">
                <div className="text-lg">{pkg.price}</div>
                <div className="text-xs line-through text-gray-500">{pkg.originalPrice}</div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">{pkg.title}</h3>
              
              <div className="flex items-center justify-between mb-3">
                <p className="text-gray-500 text-sm flex items-center">
                  <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  {pkg.duration}
                </p>
                <div className="flex items-center">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-4 h-4 ${i < Math.floor(pkg.rating) ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 ml-1">({pkg.reviews})</span>
                </div>
              </div>
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Destinations:</p>
                <div className="flex flex-wrap gap-1">
                  {pkg.places.map((place, i) => (
                    <span key={i} className="bg-blue-50 text-blue-700 px-2 py-1 rounded-lg text-xs font-medium">
                      {place}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl hover:from-blue-700 hover:to-blue-800 font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-lg">
                  Book Now
                </button>
                <button className="px-4 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-3 rounded-xl hover:from-gray-200 hover:to-gray-300 font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default Packages;
