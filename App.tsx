
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Copy, Check } from 'lucide-react';

import SakuraOverlay from './components/SakuraOverlay';
import MusicPlayer from './components/MusicPlayer';
import Countdown from './components/Countdown';
import { config } from './config';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [guestName, setGuestName] = useState<string>("Tamu Undangan");
  const [isCopied, setIsCopied] = useState(false);
  const { scrollY } = useScroll();
  
  // Parallax transforms
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacityHero = useTransform(scrollY, [0, 400], [1, 0]);

  useEffect(() => {
    // Extract guest name from URL query parameter 'to' or hash
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get('to');
    
    if (toParam) {
      setGuestName(decodeURIComponent(toParam));
    } else if (window.location.hash) {
      setGuestName(decodeURIComponent(window.location.hash.substring(1).replace(/_/g, ' ')));
    }
  }, []);

  const handleEnter = () => {
    setHasEntered(true);
    window.scrollTo(0, 0);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="bg-paper min-h-screen relative overflow-hidden">
      {!hasEntered ? (
        <div className="h-screen w-full relative overflow-hidden flex flex-col items-center justify-center bg-paper text-ink">
           {/* Background Ink Effects */}
           <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <img 
                src={config.backgrounds.welcome}
                alt="Background Texture" 
                className="w-full h-full object-cover"
              />
           </div>
           
           <SakuraOverlay />
           
           <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="z-10 text-center px-6 max-w-lg border-y border-ink/20 py-12 bg-white/50 backdrop-blur-sm shadow-xl"
           >
              <h3 className="text-xl font-chinese tracking-[0.2em] mb-4">THE WEDDING OF</h3>
              <div className="font-serif text-5xl md:text-6xl mb-6 flex flex-col gap-2">
                <span>{config.couple.groom.firstName}</span>
                <span className="text-3xl font-script text-gray-500">&</span>
                <span>{config.couple.bride.firstName}</span>
              </div>
              
              <div className="mt-8 mb-8">
                <p className="text-sm font-chinese text-gray-600 mb-2">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                <h2 className="text-2xl font-bold font-serif capitalize">{guestName}</h2>
              </div>

              <button 
                onClick={handleEnter}
                className="px-8 py-3 bg-ink text-paper font-serif tracking-widest hover:bg-gray-800 transition-colors duration-300 rounded-sm"
              >
                BUKA UNDANGAN
              </button>
           </motion.div>
        </div>
      ) : (
        <>
          <MusicPlayer isPlaying={hasEntered} />
          <SakuraOverlay />

          {/* --- HERO SECTION --- */}
          <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Parallax Background Image */}
            <motion.div 
              style={{ y: y1 }}
              className="absolute inset-0 z-0"
            >
              <img 
                src={config.backgrounds.hero}
                alt="Couple Hero" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper/20 to-paper"></div>
            </motion.div>

            {/* Hero Content */}
            <motion.div 
              style={{ opacity: opacityHero, y: y2 }}
              className="relative z-10 text-center px-4"
            >
              <p className="font-chinese tracking-[0.3em] text-lg mb-4">{config.texts.heroTitle}</p>
              <h1 className="font-script text-7xl md:text-9xl mb-4 leading-tight">
                {config.couple.groom.firstName} & {config.couple.bride.firstName}
              </h1>
              <p className="font-serif italic text-xl mt-6">{config.texts.heroDate}</p>
              
              <div className="mt-12 animate-bounce opacity-50">
                 <span className="block text-xs uppercase tracking-widest">Scroll Down</span>
                 <div className="w-[1px] h-12 bg-ink mx-auto mt-2"></div>
              </div>
            </motion.div>
          </section>

          {/* --- GREETING & QUOTE --- */}
          <section className="py-20 px-6 max-w-4xl mx-auto text-center relative">
            <div className="absolute top-0 left-0 text-9xl text-gray-200 font-script -z-10 opacity-50 transform -translate-x-10">Love</div>
            <img 
              src={config.backgrounds.flowerDecor} 
              className="w-24 h-24 mx-auto mb-6 rounded-full object-cover opacity-80" 
              alt="decoration" 
            />
            
            <p className="font-chinese text-sm uppercase tracking-widest mb-6 text-gray-500">{config.texts.greetingHeader}</p>
            <p className="font-serif text-lg leading-loose italic text-gray-700">
              {config.texts.quote}
            </p>
            <p className="mt-4 font-chinese font-bold text-sm">{config.texts.quoteSource}</p>
          </section>

          {/* --- SAVE THE DATE --- */}
          <section className="py-16 bg-ink text-paper relative">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="container mx-auto px-4 text-center relative z-10">
               <h2 className="text-3xl font-serif mb-8 border-b border-paper/30 inline-block pb-4">Save The Date</h2>
               <Countdown />
               <div className="mt-8 text-xl font-chinese">
                 <p>{new Date(config.weddingDate).toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
               </div>
            </div>
          </section>

          {/* --- COUPLE PROFILE --- */}
          <section className="py-24 container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24">
              
              {/* Groom */}
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center md:text-right flex-1"
              >
                 <div className="relative inline-block mb-6 group">
                    <div className="absolute inset-0 border-2 border-ink transform translate-x-2 translate-y-2 transition-transform group-hover:translate-x-1 group-hover:translate-y-1"></div>
                    <img 
                      src={config.couple.groom.photo} 
                      alt={config.couple.groom.firstName} 
                      className="relative w-64 h-80 object-cover grayscale brightness-110 contrast-125" 
                    />
                 </div>
                 <h3 className="text-4xl font-script mb-2">{config.couple.groom.fullName}</h3>
                 <p className="text-gray-600 font-chinese text-sm">{config.couple.groom.description}</p>
              </motion.div>

              <div className="text-4xl font-script text-gray-400">&</div>

              {/* Bride */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center md:text-left flex-1"
              >
                 <div className="relative inline-block mb-6 group">
                    <div className="absolute inset-0 border-2 border-ink transform -translate-x-2 translate-y-2 transition-transform group-hover:-translate-x-1 group-hover:translate-y-1"></div>
                    <img 
                      src={config.couple.bride.photo} 
                      alt={config.couple.bride.firstName} 
                      className="relative w-64 h-80 object-cover grayscale brightness-110 contrast-125" 
                    />
                 </div>
                 <h3 className="text-4xl font-script mb-2">{config.couple.bride.fullName}</h3>
                 <p className="text-gray-600 font-chinese text-sm">{config.couple.bride.description}</p>
              </motion.div>

            </div>
          </section>

          {/* --- EVENT LOCATION --- */}
          <section className="py-24 bg-gray-100 relative overflow-hidden">
            {/* Ink splash decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-black rounded-full mix-blend-multiply filter blur-3xl opacity-5 transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full mix-blend-multiply filter blur-3xl opacity-5 transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="container mx-auto px-6 text-center relative z-10">
              <h2 className="text-4xl font-serif mb-16">Rangkaian Acara</h2>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
                 {config.events.map((event) => (
                   <div key={event.id} className="bg-white p-10 shadow-lg border-t-4 border-black relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
                     <div className="absolute -right-4 -bottom-4 text-9xl text-gray-50 opacity-50 font-script pointer-events-none">{`0${event.id}`}</div>
                     <h3 className="text-2xl font-bold font-chinese mb-4">{event.title}</h3>
                     <div className="w-10 h-[2px] bg-black mx-auto mb-6"></div>
                     <p className="font-bold mb-2">{event.time}</p>
                     <p className="text-gray-600">{event.locationName}</p>
                     <p className="text-gray-500 text-sm mt-2">{event.address}</p>
                   </div>
                 ))}
              </div>

              {/* Styled Map Section */}
              <div className="max-w-4xl mx-auto relative group mt-12">
                 {/* Abstract Ink/Graphic Elements behind map */}
                 <div className="absolute -top-10 -left-10 w-40 h-40 bg-ink/10 rounded-full blur-2xl -z-10"></div>
                 <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-ink/5 rounded-full blur-2xl -z-10"></div>
                 
                 {/* Decorative Frames */}
                 <div className="absolute inset-0 border-2 border-ink/20 transform rotate-1 transition-transform duration-500 group-hover:rotate-2"></div>
                 <div className="absolute inset-0 border-2 border-ink/10 transform -rotate-1 transition-transform duration-500 group-hover:-rotate-2"></div>

                 <div className="relative bg-white p-1 shadow-2xl overflow-hidden">
                    <iframe 
                      src={config.location.mapEmbedUrl}
                      width="100%" 
                      height="450" 
                      style={{ border: 0, filter: 'grayscale(100%) contrast(1.1)' }} 
                      allowFullScreen={false} 
                      loading="lazy"
                      title="Wedding Location Map"
                      className="w-full h-[400px] md:h-[500px] object-cover"
                    ></iframe>
                    
                    {/* Floating Map Button */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-full text-center px-4">
                      <a 
                        href={config.location.googleMapsLink}
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-ink text-paper hover:bg-white hover:text-ink border-2 border-ink transition-all duration-300 uppercase tracking-[0.2em] text-xs shadow-lg font-serif group-hover:scale-105"
                      >
                        <MapPin size={16} /> Buka Google Maps
                      </a>
                    </div>
                 </div>
                 
                 {/* Graphic Overlay Elements */}
                 <div className="absolute -top-6 -right-6 pointer-events-none opacity-40 mix-blend-multiply">
                    <svg width="100" height="100" viewBox="0 0 100 100">
                       <circle cx="50" cy="50" r="40" fill="currentColor" className="text-gray-300" filter="url(#noiseFilter)" />
                    </svg>
                 </div>
              </div>
            </div>
          </section>

          {/* --- GALLERY --- */}
          <section className="py-20 container mx-auto px-4">
            <h2 className="text-4xl font-serif text-center mb-12">Our Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
               {config.gallery.map((imgUrl, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   transition={{ duration: 0.5, delay: i * 0.1 }}
                   className={`relative overflow-hidden group ${i === 1 || i === 4 ? 'col-span-2 row-span-2 h-[416px]' : ''}`}
                 >
                   <img 
                     src={imgUrl} 
                     alt={`Gallery ${i}`}
                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                   />
                   <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                 </motion.div>
               ))}
            </div>
          </section>

          {/* --- WEDDING GIFT --- */}
          <section className="py-20 bg-ink text-paper text-center px-4 relative">
             <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
             <div className="max-w-xl mx-auto relative z-10">
                <h2 className="text-3xl font-serif mb-6">Wedding Gift</h2>
                <p className="mb-10 text-gray-300 font-light">
                  Doa restu Anda merupakan karunia yang sangat berarti bagi kami. 
                  Dan jika memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi kado secara cashless.
                </p>

                <div className="bg-white text-ink p-8 rounded-sm shadow-2xl transform rotate-1 hover:rotate-0 transition-transform duration-300">
                   <div className="flex justify-between items-center mb-6">
                     <span className="font-bold text-xl tracking-widest">{config.gift.bankName}</span>
                     {config.gift.bankLogo && <img src={config.gift.bankLogo} alt={config.gift.bankName} className="h-4 object-contain" />}
                   </div>
                   <div className="text-left mb-4">
                     <p className="text-sm text-gray-500 uppercase tracking-wider mb-1">Nomor Rekening</p>
                     <div className="flex items-center gap-4">
                       <p className="text-2xl font-mono font-bold">{config.gift.accountNumber}</p>
                       <button 
                         onClick={() => copyToClipboard(config.gift.accountNumber)} 
                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                         title="Copy"
                       >
                         {isCopied ? <Check size={18} className="text-green-600" /> : <Copy size={18} />}
                       </button>
                     </div>
                     <p className="mt-2 text-lg font-serif">a.n {config.gift.accountName}</p>
                   </div>
                </div>
             </div>
          </section>

          {/* --- FOOTER --- */}
          <footer className="py-12 bg-white text-center relative overflow-hidden">
            <SakuraOverlay />
            <div className="relative z-10">
              <h2 className="text-5xl font-script mb-4">{config.texts.closingTitle}</h2>
              <p className="font-chinese text-gray-600 mb-8 max-w-lg mx-auto px-4">{config.texts.closingText}</p>
              
              <div className="w-16 h-[1px] bg-black mx-auto mb-4"></div>
              <p className="font-serif font-bold text-xl">{config.couple.groom.firstName} & {config.couple.bride.firstName}</p>
              
              <div className="mt-12 text-xs text-gray-400">
                 <p>Designed with Love & Ink</p>
              </div>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
