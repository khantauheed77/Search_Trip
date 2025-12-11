import React from 'react';

const Stats = () => {
  const stats = [
    { number: "500+", label: "Happy Travelers", icon: "👥" },
    { number: "50+", label: "Destinations", icon: "📍" },
    { number: "4.9", label: "Average Rating", icon: "⭐" },
    { number: "24/7", label: "Customer Support", icon: "🎧" }
  ];

  return (
    <div className="py-16 relative" style={{backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2070&auto=format&fit=crop)', backgroundSize: 'cover', backgroundPosition: 'center'}}>
      <div className="absolute inset-0 bg-blue-900/80"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center text-white">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
              <div className="text-lg opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;