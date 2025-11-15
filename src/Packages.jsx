import React from "react";
import { ThreeDCardDemo } from "./components/ui/three-cards-demo";

const packages = [
  {
    title: "Classic Kashmir Tour",
    duration: "4 Days / 3 Nights",
    price: "₹12,999",
    places: ["Srinagar", "Dal Lake", "Mughal Gardens", "Gulmarg"],
    image:
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1170&auto=format&fit=crop",
  },
  {
    title: "Gulmarg Snow Adventure",
    duration: "3 Days / 2 Nights",
    price: "₹10,499",
    places: ["Gulmarg", "Gondola", "Kongdori Mountains"],
    image:
      "https://images.unsplash.com/photo-1649794759593-ad80231b7b7c?q=80&w=1170&auto=format&fit=crop",
  },
  {
    title: "Tulip Festival Special",
    duration: "5 Days / 4 Nights",
    price: "₹15,999",
    places: ["Srinagar", "Tulip Garden", "Sonmarg", "Gulmarg", "Dal Lake"],
    image:
      "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8a2FzaG1pcnxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    title: "Honeymoon Package",
    duration: "5 Days / 4 Nights",
    price: "₹18,499",
    places: ["Srinagar", "Pahalgam", "Gulmarg", "Dal Lake Houseboat"],
    image:
      "https://images.unsplash.com/photo-1648471745757-9037236cea03?q=80&w=754&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const Packages = () => {
  return (
    <div className="py-20 relative" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1627894485200-b92fb4353967?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>
      {/* Section Header */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="text-4xl font-bold text-white">Our Kashmir Packages</h2>
        <p className="text-white mt-2">Choose the perfect trip for your next adventure</p>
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
              <div className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                {pkg.price}
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{pkg.title}</h3>
              <p className="text-gray-500 text-sm mb-3 flex items-center">
                <svg className="w-4 h-4 mr-2 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                {pkg.duration}
              </p>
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
                <button className="flex-1 bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-800 font-semibold transition-all duration-300 cursor-pointer">
                  Book Now
                </button>
                <button className="px-4 bg-gray-100 text-gray-700 py-2 rounded-xl hover:bg-gray-200 font-semibold transition-all duration-300 cursor-pointer">
                  Contact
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
