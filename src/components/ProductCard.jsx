import React from 'react';

const ProductCard = ({ product }) => {
  return (
    // Kartın tamamına "group" sınıfı verdik, böylece hover efektleri birbirini tetikleyecek
    <div className="group flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
      
      {/* GÖRSEL ALANI */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name}
          loading="lazy" /* 1. İYİLEŞTİRME: LAZY LOADING BURADA! (Sadece ekranda görününce yüklenir) */
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110" /* 2. İYİLEŞTİRME: HOVER ZOOM EFEKTİ */
        />
        {/* Fotoğrafın üzerine gelince çok hafif bir karanlık katman iner (Zarafet katar) */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* YAZI VE BUTON ALANI */}
      <div className="p-6 flex flex-col flex-grow text-center bg-white z-10">
        <h3 className="text-gray-900 font-medium text-lg leading-snug mb-6 flex-grow">
          {product.name}
        </h3>
        
        {/* SHOPIER SATIN AL BUTONU */}
        <a 
          href={product.shopierUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-block bg-gray-900 text-white font-bold tracking-wide py-3.5 rounded-2xl hover:bg-gray-800 hover:shadow-lg transition-all active:scale-95"
        >
          Satın Al
        </a>
      </div>
    </div>
  );
};

export default ProductCard;