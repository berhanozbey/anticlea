import React, { useState, useEffect } from 'react';
import logo from './assets/Logo-2.png'; // Yeni şeffaf logonun ismi ve yolu güncellendi
import { products } from './data/products';
import ProductCard from './components/ProductCard';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("hepsi");
  const [currentPage, setCurrentPage] = useState("home"); 
  
  // Ürün görünürlük sayısı
  const [visibleCount, setVisibleCount] = useState(4); 

  // Filtreleme
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "hepsi" || product.categoryId === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  // Kategori veya arama değiştiğinde sayacı sıfırlar
  useEffect(() => {
    setVisibleCount(4); 
  }, [activeCategory, searchTerm]);

  const categories = [
    { id: 'hepsi', name: 'Tüm Ürünler' },
    { id: 'dogal-tas', name: 'Doğal Taş' },
    { id: 'set-boncuk', name: 'Set Boncuk Kolyeler' },
    { id: 'paslanmaz-celik', name: 'Paslanmaz Çelik Kolye' },
    { id: 'altin-kaplama', name: 'Altın Kaplama Kolye' }
  ];

  return (
    // Sayfa arka planına çok uçuk bir lila esintisi verdik
    <div className="bg-fuchsia-50/20 min-h-screen flex flex-col relative">
      
      {/* 1. YÜZEN WHATSAPP BUTONU */}
      <a 
        href="https://wa.me/905412528927?text=Merhaba%20Anticlea,%20ürünleriniz%20hakkında%20bilgi%20almak%20istiyorum." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-[0_8px_30px_rgb(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_8px_30px_rgb(37,211,102,0.6)] transition-all duration-300 z-[100]"
        title="Bize WhatsApp'tan Ulaşın"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="currentColor" viewBox="0 0 16 16">
          <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
        </svg>
      </a>

      {/* Header - Şeffaf Logo Uyumlu */}
      <header className="border-b border-fuchsia-100 sticky top-0 bg-white/80 backdrop-blur-md z-50 shadow-sm shadow-fuchsia-50/30">
        <div className="max-w-7xl mx-auto px-4 h-24 flex items-center justify-between">
          <div 
            className="h-full py-4 flex items-center cursor-pointer group"
            onClick={() => setCurrentPage("home")}
          >
            {/* Şeffaf logo olduğu için artık mix-blend gibi kodlara gerek yok */}
            <img 
              src={logo} 
              alt="Anticlea Co." 
              className="h-full object-contain transition-transform duration-300 group-hover:scale-105" 
            />
          </div>

          <nav className="flex items-center gap-4 md:gap-8 font-medium text-sm md:text-base">
            {[
              { id: "home", name: "Koleksiyon" },
              { id: "about", name: "Hikayemiz" },
              { id: "contact", name: "İletişim" }
            ].map(page => (
              <button 
                key={page.id}
                onClick={() => setCurrentPage(page.id)} 
                className={`transition-all duration-300 pb-1 hover:text-fuchsia-600 ${
                  currentPage === page.id 
                    ? "text-fuchsia-700 border-b-2 border-fuchsia-600 font-semibold" 
                    : "text-gray-500"
                }`}
              >
                {page.name}
              </button>
            ))}
          </nav>
        </div>
      </header>
      
      {/* İÇERİK */}
      <div className="flex-grow">
        {currentPage === "home" && (
          <div className="animate-fade-in">
            {/* HERO BANNER */}
            <section className="relative h-[500px] md:h-[600px] w-full overflow-hidden flex items-center justify-center bg-gradient-to-br from-fuchsia-100 via-pink-50 to-orange-50">
              <div className="absolute top-0 left-0 w-full h-full opacity-30">
                <div className="absolute top-10 left-10 w-64 h-64 bg-fuchsia-300 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-10 right-10 w-80 h-80 bg-pink-300 rounded-full blur-[120px]"></div>
              </div>

              <div className="relative z-10 text-center px-4 max-w-4xl">
                <h1 className="text-4xl md:text-7xl font-serif font-bold text-gray-900 mb-6 drop-shadow-sm">
                  Doğanın Enerjisi <span className="text-fuchsia-600 italic">Teninizde</span>
                </h1>
                <p className="text-lg md:text-2xl text-gray-700 font-light mb-10 tracking-wide">
                  Eşsiz el işçiliği ile şekillenen hakiki doğal taş kolyeler.
                </p>
                <button 
                  onClick={() => {
                    const element = document.getElementById('koleksiyon');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-10 py-4 bg-fuchsia-600 text-white rounded-full font-bold hover:bg-fuchsia-700 transition-all shadow-lg shadow-fuchsia-200/50 hover:scale-105 active:scale-95"
                >
                  Koleksiyonu Keşfet
                </button>
              </div>
            </section>
            
            <main id="koleksiyon" className="max-w-7xl mx-auto px-4 py-16">
              
              {/* ARAMA VE FİLTRELEME */}
              <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-16">
                <div className="relative w-full md:w-96 group">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 text-fuchsia-300 group-focus-within:text-fuchsia-500 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </span>
                  <input 
                    type="text" 
                    placeholder="Koleksiyonda ara..."
                    value={searchTerm}
                    className="w-full pl-14 pr-10 py-4 bg-white border border-fuchsia-100 rounded-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-fuchsia-200 focus:border-fuchsia-300 transition-all shadow-lg shadow-fuchsia-100/20 text-gray-800 font-light"
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                
                <div className="flex gap-2.5 overflow-x-auto pb-2 w-full md:w-auto hide-scrollbar px-1">
                  {categories.map(cat => (
                    <button
                      key={cat.id} 
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-7 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 transform ${
                        activeCategory === cat.id 
                        ? 'bg-fuchsia-600 text-white shadow-lg shadow-fuchsia-200/60 scale-105' 
                        : 'bg-white border border-fuchsia-100 text-gray-600 hover:bg-fuchsia-50 hover:border-fuchsia-200'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ürün Izgarası */}
              {displayedProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-7 gap-y-12">
                    {displayedProducts.map(product => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {visibleCount < filteredProducts.length && (
                    <div className="flex justify-center mt-20">
                      <button 
                        onClick={() => setVisibleCount(prev => prev + 4)} 
                        className="px-12 py-4 bg-white border-2 border-fuchsia-500 text-fuchsia-600 rounded-full font-bold hover:bg-fuchsia-600 hover:text-white transition-all shadow-md hover:shadow-xl hover:shadow-fuchsia-100 transform hover:-translate-y-1 active:scale-95"
                      >
                        Daha Fazla Tasarım Gör
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-32 px-4 bg-white/50 rounded-[3rem] border border-fuchsia-100 mt-10">
                  <span className="text-7xl block mb-8">✨</span>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">Eşleşen Tasarım Bulunamadı</h3>
                  <button 
                    onClick={() => {setSearchTerm(""); setActiveCategory("hepsi");}}
                    className="px-10 py-4 bg-fuchsia-600 text-white rounded-full font-semibold hover:bg-fuchsia-700 transition-colors shadow-lg"
                  >
                    Tüm Koleksiyonu Göster
                  </button>
                </div>
              )}
            </main>
          </div>
        )}

        {currentPage === "about" && <About />}
        {currentPage === "contact" && <Contact />}
      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t border-fuchsia-100 pt-20 pb-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center md:text-left">
            <div className="space-y-6">
              <img 
                src={logo} 
                alt="Anticlea Co." 
                className="h-12 object-contain mx-auto md:mx-0" 
              />
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0 font-light italic">
                "Doğanın hikayesini ruhunuzda taşıyın."
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-fuchsia-900 uppercase tracking-widest text-xs mb-5">Hızlı Menü</h4>
              <ul className="space-y-3 text-gray-500 text-sm font-light">
                <li><button onClick={() => setCurrentPage("home")} className="hover:text-fuchsia-600 transition-colors">Tüm Koleksiyon</button></li>
                <li><button onClick={() => setCurrentPage("about")} className="hover:text-fuchsia-600 transition-colors">Biz Kimiz?</button></li>
                <li><button onClick={() => setCurrentPage("contact")} className="hover:text-fuchsia-700 transition-colors">İletişim</button></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-fuchsia-900 uppercase tracking-widest text-xs mb-5">Bize Ulaşın</h4>
              <ul className="space-y-3.5 text-gray-500 text-sm flex flex-col items-center md:items-start font-light">
                <li>
                  <a href="https://www.instagram.com/anticleaco/" target="_blank" rel="noopener noreferrer" className="hover:text-fuchsia-600 transition-colors flex items-center gap-2">
                    <span className="p-1 bg-fuchsia-50 rounded text-fuchsia-600 font-bold italic">@</span> anticleaco
                  </a>
                </li>
                <li><a href="mailto:anticleajewelry@gmail.com" className="hover:text-fuchsia-600 transition-colors flex items-center gap-2">✉️ anticleajewelry@gmail.com</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-fuchsia-50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-gray-400 uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Anticlea Co.</p>
            <p>Handcrafted with ❤️</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;