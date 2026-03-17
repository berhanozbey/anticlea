import React, { useState, useEffect } from 'react';

const banners = [
  {
    id: 1,
    title: "Doğanın Enerjisi Teninizde",
    subtitle: "Eşsiz el işçiliği ile şekillenen hakiki doğal taş kolyeler.",
    image: "https://images.unsplash.com/photo-1611085583191-a3b1a302c481?auto=format&fit=crop&q=80&w=1920",
    buttonText: "Koleksiyonu Keşfet"
  },
  {
    id: 2,
    title: "Zamansız Şıklık: Çelik Serisi",
    subtitle: "Modern çizgilerle tasarlanmış, kararmayan çelik koleksiyonu.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1920",
    buttonText: "Çelik Takıları Gör"
  },
  {
    id: 3,
    title: "Parıltınızı Yansıtın",
    subtitle: "24 Ayar altın kaplama ile ışıldayan zarif tasarımlar.",
    image: "https://images.unsplash.com/photo-1573408302185-9127ff5f6d33?auto=format&fit=crop&q=80&w=1920",
    buttonText: "Altın Kaplamaları İncele"
  }
];

const Hero = ({ onExploreClick }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[500px] md:h-[650px] w-full overflow-hidden bg-gray-900">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={banner.image} 
            alt={banner.title} 
            className="w-full h-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-white text-4xl md:text-7xl font-serif font-bold mb-6 drop-shadow-2xl">
              {banner.title}
            </h2>
            <p className="text-gray-200 text-lg md:text-2xl max-w-3xl mb-10 font-light drop-shadow-lg">
              {banner.subtitle}
            </p>
            <button 
              onClick={onExploreClick}
              className="bg-white text-black px-12 py-4 rounded-full font-semibold text-lg hover:bg-gray-200 transition-all transform hover:scale-110"
            >
              {banner.buttonText}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Hero;