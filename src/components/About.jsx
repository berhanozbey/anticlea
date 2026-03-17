import React from 'react';

const About = () => {
  return (
    // Arka plana çok hafif, yumuşak bir pembe-lila tonu verdik
    <div className="max-w-4xl mx-auto px-4 py-20 min-h-[60vh] flex flex-col justify-center animate-fade-in bg-pink-50/20">
      
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-gray-900 mb-6">Hikayemiz</h2>
        {/* Siyah çizgiyi, canlı bir lila-pembe ile değiştirdik */}
        <div className="w-24 h-1 bg-fuchsia-600 mx-auto rounded-full shadow-sm"></div>
      </div>
      
      {/* Kutunun arka planını 'bg-gray-50/50'den 'bg-white/90'a çektik (parlaması için).
        Kenarlığı (border) da lila tonuna uyarladık.
      */}
      <div className="bg-white/90 p-8 md:p-14 rounded-[2rem] shadow-lg text-center md:text-left leading-relaxed text-gray-800 space-y-6 border border-fuchsia-100">
        <p className="text-lg md:text-xl font-light">
          Doğanın eşsiz güzelliklerini ve el işçiliğinin zarif dokunuşlarını bir araya getiren <strong className="font-medium text-gray-950">Anticlea</strong>, ruhunuza dokunacak tasarımlar üretmek amacıyla kuruldu.
        </p>
        
        <p className="text-lg md:text-xl font-light">
          {/* Kurucunun ismini belirgin bir lila rengiyle vurguladık */}
          Kurucumuz <strong className="font-semibold text-fuchsia-800">Aleyna Özer</strong>'in tutkusuyla hayata geçen bu serüvende; her bir doğal taşın enerjisini, paslanmaz çeliğin gücünü ve altın kaplamanın ışıltısını özenle harmanlıyoruz. Seri üretimden uzak, her biri eşsiz ve sevgiyle tasarlanan koleksiyonlarımızla tarzınızı yansıtmanıza eşlik ediyoruz.
        </p>
        
        {/* Alıntı sözün rengini de gri yerine tatlı bir lila tonuna çektik */}
        <p className="text-xl md:text-2xl font-serif italic text-fuchsia-600 mt-10 text-center font-medium">
          "En güzel takı, sizin hikayenizi anlatandır."
        </p>
      </div>
    </div>
  );
};

export default About;