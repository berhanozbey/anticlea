import React from 'react';

const Contact = () => {
  // 1. WhatsApp Ayarları
  const whatsappNumber = "905412528927";
  const waMessage = encodeURIComponent("Merhaba Anticlea, ürünleriniz hakkında bilgi almak istiyorum.");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${waMessage}`;

  // 2. Mail Ayarları
  const email = "anticleajewelry@gmail.com";
  const emailSubject = encodeURIComponent("Anticlea İletişim / Sipariş");
  const emailBody = encodeURIComponent("Merhaba Aleyna Hanım,\n\n");
  const mailtoLink = `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    // Arka plana çok hafif bir lila esintisi verdik
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-[70vh] flex flex-col justify-center animate-fade-in bg-fuchsia-50/10">
      
      {/* Sayfa Başlığı */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">İletişim</h2>
        {/* Siyah çizgi artık markanın canlı pembe-lila tonunda */}
        <div className="w-24 h-1 bg-fuchsia-500 mx-auto rounded-full shadow-sm"></div>
        <p className="mt-8 text-lg text-fuchsia-900/60 font-light">Soru, görüş ve sipariş destek talepleriniz için bize bir tıkla ulaşabilirsiniz.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto w-full px-2">
        
        {/* WhatsApp Kartı */}
        <div className="bg-white border border-green-50 p-10 rounded-[2.5rem] shadow-sm text-center hover:shadow-2xl hover:shadow-green-100/50 transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full">
          <div className="w-20 h-20 bg-[#25D366] text-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg shadow-green-200/60">
            💬
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">WhatsApp</h3>
          <p className="text-gray-500 mb-8 font-light flex-grow">Hızlı destek için doğrudan <span className="text-green-600 font-medium">Aleyna Özer</span> ile iletişime geçin.</p>
          
          <a 
            href={whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full inline-flex justify-center items-center gap-2 px-6 py-4 bg-[#25D366] rounded-2xl text-white font-bold hover:bg-[#1ebd5c] transition-all shadow-md hover:shadow-xl active:scale-95"
          >
            Mesaj Gönder
          </a>
        </div>

        {/* E-Posta Kartı - Siyah yerine Canlı Lila/Pembe Tonları */}
        <div className="bg-white border border-fuchsia-50 p-10 rounded-[2.5rem] shadow-sm text-center hover:shadow-2xl hover:shadow-fuchsia-100/50 transition-all duration-500 transform hover:-translate-y-2 flex flex-col h-full">
          {/* Siyah ikon kutusu lila oldu */}
          <div className="w-20 h-20 bg-fuchsia-600 text-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-4xl shadow-lg shadow-fuchsia-200/60">
            ✉️
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">E-Posta</h3>
          <p className="text-gray-500 mb-8 font-light flex-grow">Detaylı sorularınız ve işbirlikleri için bize yazın.</p>
          
          <a 
            href={mailtoLink}
            className="w-full inline-flex justify-center items-center gap-2 px-6 py-4 bg-fuchsia-600 rounded-2xl text-white font-bold hover:bg-fuchsia-700 transition-all shadow-md hover:shadow-xl active:scale-95"
          >
            Bize Mail Atın
          </a>
        </div>

      </div>

      {/* Alt kısma tatlı bir not */}
      <p className="text-center mt-12 text-fuchsia-300 font-serif italic">
        Size yardımcı olmaktan mutluluk duyarız.
      </p>
    </div>
  );
};

export default Contact;