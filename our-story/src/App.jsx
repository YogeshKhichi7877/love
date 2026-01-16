
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, RefreshCw, Mail, ListChecks, Trash2, CheckCircle, ArrowRight, Star, CloudRain, MessageCircle } from 'lucide-react';

// ✅ AUTO-PLAY ROMANTIC MUSIC ON SITE LOAD (NO BUTTON NEEDED)

// Define ALL data locally 
const memories = [
  { id: 1, title: "Our First Non-veg Meal at Outside", date: "", description: "That day was full of joy , i was litteraly enjoying every moment with , the time when you sit at the front seat of the car , i was driving by holding your hand . This was dream came true . That expression i can still fell in my hands whenever I drive my car i Miss you so much that time . ", image: "/restau.jpeg" },
  { id: 2, title: "First Sunset Together ", date: "Dec 16, 2025", description: "This was the day I was dreamy from last soo many days , When finaly we started our trip i was loaded with full of exitment , that long drive with you on my bike with earphones in our ears , that long drive with full of exitment . This was in my Dream to see SunSet with you at Beach which was super Seccessfull .🌴🏖️", image: "/beach2.jpeg" },
  { id: 3, title: "My Birthday ", date: "DEC 3, 2025", description: "This was the first time when i was crying after going home because I never got such a Surprice on my birthday , when i was a kid i Waited for my birthday but whenever it comes i Got nothing like that , But you made my Bachpan ki wish Complete .And also that gift , i can never and ever forget about tht gift Thank you sooo much ....... 🎂🎂🎁🧧", image: "/birthday.jpeg" },
  { id : 4 , title : "First Rose " , date : "AUG 22 , 2025" , description : "How can i forget about you rose which you have given to me with all your love packed in it . Vo mere pass abhi tak sambhal ke rakha hua hai , Usko kabhi kuch hone nahi dunga jabh tak jinda hu vo mere sath rahega , Marte time mere sath hi jaega dont worry . :)🌹🌹🌹" , image : "/rose1.jpeg"}
];

const promises = [
  { id: 1, title: "Complete Honesty", content: "No more secrets. Full transparency from this day forward." },
  { id: 2, title: "Active Listening", content: "I'll hear you completely before responding. Your feelings matter most. Jitna dukh jhelna tha jhel liya abh se sirf khusiya rahegi ." },
  { id: 3, title: "Daily Appreciation", content: "Each day will be your best , No more complains from me " },
  { id: 4, title: "Quality Time", content: "Every time you will need me i will be their , Only us " },
  { id: 5, title: "Never Give Up", content: "Through every storm, I'll fight for us. Fir farak nahi padta ki mujhe kitna seehna pade ." },
  { id: 6, title: "Be Better", content: "I'll grow into the partner you deserve. Jese tum Bola karti thi vese partner tum sach me deserve karti hoo . " }
];

const reasonsWhy = [
  "Your laugh lights up my darkest days.",
  "The way you look at me when you think I'm not looking.",
  "The comfort I feel just sitting in silence with you.",
  "The way you make everything better just by being you.",
  "How you support in my studies even when i am feeling down .",
  "The time spend with you makes a lifetime memory .",
  "Your endless kindness and beautiful heart.",
  "You are the Only Girl i want with my Heart.",
  "How you challenge me to be a better man.",
];

// 🎵 BACKGROUND MUSIC - AUTOPLAYS SILENTLY ON LOAD
const BackgroundMusic = () => {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const playMusic = async () => {
      try {
        audio.volume = 0.3; // Soft volume for romance
        audio.loop = true;
        await audio.play();
      } catch (error) {
        // Autoplay blocked - will play on first user interaction
        const handleInteraction = () => {
          audio.play().catch(e => console.log('Music play:', e));
          document.removeEventListener('click', handleInteraction);
          document.removeEventListener('touchstart', handleInteraction);
        };
        document.addEventListener('click', handleInteraction, { once: true });
        document.addEventListener('touchstart', handleInteraction, { once: true });
      }
    };

    audio.load();
    const playPromise = playMusic();

    return () => {
      audio.pause();
      document.removeEventListener('click', playMusic);
    };
  }, []);

  return (
    <>
      <audio 
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        preload="auto"
        className="hidden"
      />
      {/* Subtle music visualizer */}
      <motion.div 
        animate={{ y: [0, -2, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="fixed top-6 right-6 z-[101] flex items-center gap-2 bg-white/80 backdrop-blur-xl px-4 py-2 rounded-full shadow-xl border border-rose-200/50"
      >
        <div className="flex gap-1 items-end h-4 p-1 bg-gradient-to-r from-rose-400/50 to-pink-400/50 rounded-lg">
          <motion.div animate={{ height: [2, 8, 2] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-0.5 bg-rose-400 rounded" />
          <motion.div animate={{ height: [2, 6, 2] }} transition={{ repeat: Infinity, duration: 1.1 }} className="w-0.5 bg-pink-400 rounded" />
          <motion.div animate={{ height: [2, 10, 2] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-0.5 bg-rose-500 rounded" />
        </div>
        <span className="text-xs text-rose-500 font-bold tracking-wider">♪</span>
      </motion.div>
    </>
  );
 };
 const PolaroidGallery = () => {
  // We use a state to track which photo is currently on top
  const [highestZ, setHighestZ] = useState(10);
  const [onTopId, setOnTopId] = useState(null);

  const [photos] = useState([
    { id: 1, url: "/cutie.jpeg", caption: "MY CUTIE IN GARBA DRESS ..✨", rotate: -15, x: -250, y: -100 },
    { id: 2, url: "/beach.jpeg", caption: "Beach day 🏖️🌞 ", rotate: 10, x: 200, y: -120 },
    { id: 3, url: "/beach3.jpeg", caption: "I Love our reflection ..💓", rotate: -5, x: -180, y: 120 },
    { id: 4, url: "/beach5.jpeg", caption: "Our Castle 🏰", rotate: 12, x: 220, y: 100 },
    { id: 5, url: "/focus.jpeg", caption: "Your love towards K-Dramas 😒", rotate: -8, x: 0, y: -150 },
    { id: 6, url: "/hands.jpeg", caption: "8th wonder of the world 😘", rotate: 5, x: -300, y: 50 },
    { id: 7, url: "/hangout1.jpeg", caption: "That expression! 😅🫠", rotate: -12, x: 300, y: -20 },
    { id: 8, url: "/my2.jpeg", caption: "Looking soo cool ☺️😚", rotate: 15, x: -50, y: 150 },
    { id: 9, url: "/my1.jpeg", caption: "Peace in my hoodie 😌", rotate: -3, x: 100, y: 80 },
    { id: 10, url: "/patti.jpeg", caption: "Patti ki life amar ho gayi 🍀", rotate: 7, x: -120, y: -60 },
    { id: 11, url: "/same.jpeg", caption: "Matching outfits! 👫", rotate: -10, x: 150, y: -180 }
  ]);

  const bringToFront = (id) => {
    setHighestZ(prev => prev + 1);
    setOnTopId(id);
  };

  return (
    <section className="py-20 px-4 overflow-hidden bg-rose-50/30 min-h-screen relative">
      <motion.h2 
        initial={{ opacity: 0 }} 
        whileInView={{ opacity: 1 }}
        className="text-center text-4xl md:text-6xl font-serif text-rose-800 mb-10"
      >
        Scattered Memories 📸
      </motion.h2>

      {/* The Container */}
      <div className="relative w-full max-w-6xl mx-auto h-[700px] mt-10">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            drag
            // Prevents photos from flying off the screen
            dragConstraints={{ left: -400, right: 400, top: -300, bottom: 300 }}
            onDragStart={() => bringToFront(photo.id)}
            onTap={() => bringToFront(photo.id)}
            initial={{ 
              x: photo.x, 
              y: photo.y, 
              rotate: photo.rotate,
              opacity: 0,
              scale: 0.5
            }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              zIndex: onTopId === photo.id ? highestZ : photo.id 
            }}
            whileDrag={{ scale: 1.1, cursor: "grabbing" }}
            className="absolute left-1/2 top-1/2 -ml-32 -mt-40 touch-none"
          >
            {/* The Polaroid Frame */}
            <div className="bg-white p-3 pb-12 shadow-xl border border-gray-200 w-56 md:w-64 transform transition-shadow hover:shadow-2xl">
              <div className="w-full h-48 md:h-56 bg-gray-100 overflow-hidden rounded-sm">
                <img 
                  src={photo.url} 
                  alt="" 
                  className="w-full h-full object-cover pointer-events-none" 
                  draggable="false"
                />
              </div>
              <p 
                className="mt-4 text-center text-rose-700 text-lg md:text-xl font-handwriting"
                style={{ fontFamily: "'Dancing Script', cursive", lineHeight: "1.2" }}
              >
                {photo.caption}
              </p>
              
              {/* Tape Effect at the top */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-8 bg-white/40 backdrop-blur-sm border border-white/20 rotate-1 shadow-sm" />
            </div>
          </motion.div>
        ))}
      </div>

      <p className="text-center text-rose-400 italic mt-8 animate-pulse">
        Tap or drag to move them around ✨
      </p>
    </section>
  );
};


const LoveCoupons = () => {
  const [revealed, setRevealed] = useState([]);

  const coupons = [
    { id: 1, title: "Movie Night", prize: "You pick the movie, I bring the snacks! 🍿" },
    { id: 2, title: "Angry Pass", prize: "Use this to win one argument instantly. ⚖️" },
    { id: 3, title: "Dinner Date", prize: "A home-cooked meal of your favorite dish. 🍝 ." },
    { id: 4, title: "Adventure", prize: "A surprise day trip to anywhere you want. 🚗" },
    { id: 5 , title : "stress pass" , prize : "Unlimited call pe or live face to face sunane ki permission .📞 "},
    { id:6 , title : "holidays " , prize : "Holidays ane paar tumhari kahi date prr ane jane ki ticket book hogi 🎟️. "}
  ];

  const handleReveal = (id) => {
    if (!revealed.includes(id)) {
      setRevealed([...revealed, id]);
    }
  };

  return (
    <section className="py-20 px-6 max-w-5xl mx-auto">
      <h2 className="text-4xl font-serif text-center mb-12 text-rose-800">Your Love Coupons 🎫</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {coupons.map((coupon) => (
          <motion.div
            key={coupon.id}
            whileHover={{ scale: 1.02 }}
            onClick={() => handleReveal(coupon.id)}
            className="relative h-48 cursor-pointer rounded-2xl overflow-hidden shadow-lg border-2 border-dashed border-rose-300 bg-white"
          >
            {/* The Hidden Overlay (The "Scratch" Layer) */}
            <AnimatePresence>
              {!revealed.includes(coupon.id) && (
                <motion.div
                  exit={{ opacity: 0, scale: 1.5, rotate: 10 }}
                  className="absolute inset-0 z-10 bg-gradient-to-br from-rose-400 to-pink-500 flex flex-col items-center justify-center text-white p-4 text-center"
                >
                  <Star className="mb-2 animate-pulse" />
                  <span className="font-bold tracking-widest uppercase text-sm">Tap to Reveal</span>
                  <p className="text-xs mt-1 opacity-80">{coupon.title}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* The Revealed Prize */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-rose-50">
              <CheckCircle className="text-green-500 mb-2" size={20} />
              <h4 className="font-bold text-rose-900 text-sm mb-2 underline decoration-rose-200">COUPON VALID</h4>
              <p className="text-gray-700 font-serif italic text-lg leading-tight">
                {coupon.prize}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-center mt-8 text-gray-500 italic">Valid forever. No expiration date. ❤️</p>
    </section>
  );
};

const MoodSync = () => {
  // You can manually change these values in the code before deploying
  const missingLevel = 95; // 0 to 100
  const currentMood = "Thinking about our last phone call...";

  return (
    <section className="py-20 px-6">
      <div className="max-w-xl mx-auto bg-white/70 backdrop-blur-xl p-10 rounded-[3rem] shadow-2xl border border-rose-100 text-center">
        <h3 className="text-2xl font-serif text-gray-800 mb-8">How I'm Feeling Today</h3>
        
        {/* The Missing-You Meter */}
        <div className="mb-10">
          <div className="flex justify-between mb-3 px-2 text-sm font-bold text-rose-400 tracking-widest">
            <span>MISSING YOU METER</span>
            <span>{missingLevel}%</span>
          </div>
          <div className="h-6 w-full bg-rose-100 rounded-full overflow-hidden p-1 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${missingLevel}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-rose-400 via-pink-500 to-rose-600 rounded-full flex items-center justify-end px-2"
            >
              <Heart size={12} fill="white" className="text-white animate-pulse" />
            </motion.div>
          </div>
        </div>

        {/* Status Box */}
        <div className="bg-rose-50/50 p-6 rounded-2xl border border-rose-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <RefreshCw size={14} className="text-rose-200" />
            </motion.div>
          </div>
          <span className="text-xs font-black text-rose-300 uppercase block mb-2 tracking-tighter">Current Status</span>
          <p className="text-xl font-serif text-gray-700 italic">
            "{currentMood}"
          </p>
        </div>
        
        <p className="mt-6 text-xs text-gray-400 uppercase tracking-widest">Last updated: Just now</p>
      </div>
    </section>
  );
};
// --- COMPONENTS (COMPLETED) ---

const FloatingHearts = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    {[...Array(25)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ y: "100vh", x: `${Math.random() * 100}vw`, opacity: 0 }}
        animate={{ y: "-10vh", opacity: [0, 1, 0] }}
        transition={{ duration: Math.random() * 10 + 10, repeat: Infinity, delay: Math.random() * 20 }}
        className="absolute text-rose-200/40"
      >
        <Heart size={Math.random() * 20 + 10} fill="currentColor" />
      </motion.div>
    ))}
  </div>
);
const LetterAndQuietSpace = () => {
  const letterText = `My Dearest Love,

I've spent countless nights staring at the ceiling, replaying every moment we've shared. The laughter, the quiet mornings, the way your eyes light up when you smile... and yes, the mistakes I've made.

I realize now that trust isn't rebuilt with grand gestures, but with a thousand small, consistent actions. Every honest word, every patient moment, every time I choose you over my ego.

This website is just the beginning. My promise to you is simple: I will show up every single day as the man you deserve. Not perfect, but committed. Not always right, but always trying.

You're worth every tear I've caused, every lesson I've learned, every change I'm making.

With all my love, always,
Your Yogesh`;

  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      {/* Folded Letter Effect */}
      <div className="relative mx-auto max-w-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-400/20 via-pink-200/30 to-rose-300/20 blur-xl -z-10 rounded-3xl" />
        
        <motion.div 
          initial={{ opacity: 0, rotateX: 90 }}
          whileInView={{ opacity: 1, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, type: "spring" }}
          className="relative bg-gradient-to-b from-[#fef5e7] to-[#f9e4d4] p-16 lg:p-20 rounded-3xl shadow-2xl border border-rose-200/60 max-h-[85vh] overflow-y-auto"
          style={{
            boxShadow: "0 25px 50px -12px rgba(244, 130, 130, 0.4)",
            transformStyle: "preserve-3d"
          }}
        >
          {/* Letter Fold Shadows */}
          <div className="absolute top-8 left-8 w-32 h-32 bg-gradient-to-r from-rose-300/30 to-transparent rounded-2xl -rotate-2 z-10" />
          <div className="absolute top-12 right-12 w-24 h-24 bg-gradient-to-l from-rose-200/40 to-transparent rounded-xl rotate-1 z-10" />
          
          {/* Wax Seal */}
          <div className="absolute top-6 right-6 w-20 h-20 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl border-8 border-white/80 z-20">
            <Heart className="w-10 h-10 text-white drop-shadow-lg" fill="currentColor" />
          </div>
          
          {/* Letter Content */}
          <div className="relative z-20 pt-12 pb-12">
            <h3 className="text-4xl lg:text-5xl font-serif text-rose-900 mb-12 text-center drop-shadow-lg tracking-tight leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
              A Letter From My Heart
            </h3>
            
            <div 
              className="prose prose-2xl max-w-none text-rose-800 leading-relaxed tracking-wide"
              style={{ 
                fontFamily: "'Dancing Script', 'Great Vibes', cursive",
                lineHeight: "1.6"
              }}
            >
              <p className="mb-8 text-lg lg:text-xl text-center px-4 lg:px-12">{letterText}</p>
            </div>
            
            {/* Handwritten Signature */}
            <div className="mt-16 pt-12 border-t-2 border-rose-200/50">
              <p className="text-3xl lg:text-4xl text-right italic font-serif text-rose-700 drop-shadow-md tracking-wide" style={{ fontFamily: "'Dancing Script', cursive" }}>
                With endless love,<br/>
                <span className="text-5xl text-rose-600 font-bold">Your KEDA </span>
              </p>
            </div>
          </div>

          {/* Letter Flap */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 bg-gradient-to-b from-[#fef5e7] via-[#f8e8d9] to-transparent rounded-t-3xl shadow-2xl border-t border-r-2 border-l-2 border-rose-200/60 -rotate-[2deg] z-30" />
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-44 h-20 bg-gradient-to-b from-[#f9e4d4] to-transparent rounded-t-2xl shadow-inner -rotate-[1deg] z-40" />
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-20">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-rose-300/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-200/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </div>
    </section>
  );
};


const TimelineItem = ({ data, index }) => (
  <motion.div 
    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className={`flex flex-col lg:flex-row items-center gap-12 mb-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
  >
    <motion.div 
      className="w-full lg:w-1/2"
      whileHover={{ scale: 1.02 }}
    >
      <img src={data.image} alt={data.title} className="w-full h-80 lg:h-96 object-cover rounded-[2rem] shadow-2xl border-8 border-white/50 hover:shadow-3xl transition-all duration-500" />
    </motion.div>
    <div className="w-full lg:w-1/2 text-center lg:text-left px-6">
      <span className="text-rose-400 font-bold tracking-widest uppercase text-lg mb-4 inline-block">{data.date}</span>
      <h3 className="text-4xl lg:text-5xl font-serif text-gray-800 mb-6 leading-tight">{data.title}</h3>
      <p className="text-gray-600 text-xl leading-relaxed italic">{data.description}</p>
    </div>
  </motion.div>
);

const PromiseCard = ({ data }) => (
  <motion.div 
    whileHover={{ y: -12, scale: 1.02 }} 
    className="bg-white/80 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100/50 hover:border-rose-300/80 group hover:shadow-rose-500/20 transition-all duration-500"
  >
    <div className="bg-gradient-to-r from-rose-400 to-pink-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-white shadow-lg group-hover:scale-110 transition-transform">
      <Star size={28} fill="currentColor" />
    </div>
    <h4 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-rose-700 transition-colors">{data.title}</h4>
    <p className="text-gray-600 text-lg italic leading-relaxed">{data.content}</p>
  </motion.div>
);

const LoveGenerator = () => {
  const [reason, setReason] = useState("Click to see why I'll never stop loving you...");
  const [isAnimating, setIsAnimating] = useState(false);

  const generateReason = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setReason(reasonsWhy[Math.floor(Math.random() * reasonsWhy.length)]);
      setIsAnimating(false);
    }, 400);
  };

  return (
    <section className="py-24 bg-gradient-to-r from-rose-50/70 to-pink-50/50">
      <div className="max-w-3xl mx-auto text-center bg-white/70 backdrop-blur-xl p-16 rounded-[3rem] shadow-2xl border border-rose-200/50">
        <h3 className="text-4xl md:text-5xl font-serif text-rose-800 mb-12 drop-shadow-lg">Why My Heart Chose You 💖</h3>
        <motion.p 
          key={reason}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="min-h-[140px] flex items-center justify-center text-2xl md:text-3xl text-rose-700 italic font-medium mb-12 leading-relaxed px-8"
        >
          "{reason}"
        </motion.p>
        <motion.button 
          onClick={generateReason} 
          whileHover={{ scale: 1.05 }} 
          whileTap={{ scale: 0.98 }}
          disabled={isAnimating}
          className="flex items-center justify-center gap-4 mx-auto px-12 py-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-3xl font-bold text-xl shadow-2xl hover:shadow-rose-500/50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <RefreshCw size={24} className={isAnimating ? "animate-spin" : ""} />
          {isAnimating ? "Discovering..." : "Reveal Another Reason"}
        </motion.button>
      </div>
    </section>
  );
};

const OpenWhen = () => {
  const [selectedLetter, setSelectedLetter] = useState(null);
  const letters = [
    { title: "When you miss us 💕", content: "Close your eyes, love. Feel our first hug again. That warmth? It's still here waiting for you. Feel my hand in your hand" },
    { title: "When you're angry 😔", content: "I hurt you and hate myself for it. I'm changing. Take your time — my love stays constant. Gussa gussi na karo or jaldi se ek pyari si smile de do " },
    { title: "When you're stressed 🌟", content: "Deep breath, genius. You're unstoppable. My favorite person always wins. I'm your biggest fan. A fan that can can do whatever you like " }
  ];

  return (
    <section className="py-28 px-6 lg:px-12 bg-gradient-to-br from-rose-50/80 to-pink-50/60 backdrop-blur-sm">
      <h2 className="text-center text-5xl md:text-6xl font-serif mb-20 text-rose-800 drop-shadow-2xl">Open When...</h2>
      <div className="flex flex-wrap justify-center gap-10 max-w-6xl mx-auto">
        {letters.map((letter, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -15, scale: 1.03 }} 
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedLetter(letter)}
            className="group cursor-pointer bg-white/80 backdrop-blur-xl p-12 rounded-3xl shadow-2xl border-4 border-rose-100/50 hover:border-rose-300 hover:shadow-rose-500/25 w-80 h-72 flex flex-col items-center justify-center transition-all duration-500 hover:bg-white"
          >
            <Mail className="text-rose-400 mb-8 w-20 h-20 group-hover:scale-110 transition-transform duration-300" />
            <span className="font-serif text-2xl text-center text-gray-800 leading-tight group-hover:text-rose-700 px-4">
              {letter.title}
            </span>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>
        {selectedLetter && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 bg-black/70 backdrop-blur-2xl z-[100] flex items-center justify-center p-8"
          >
            <motion.div 
              initial={{ scale: 0.85, y: 30 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.85, y: 30 }}
              className="bg-white/95 backdrop-blur-3xl p-12 lg:p-16 rounded-3xl max-w-2xl w-full shadow-2xl relative border-l-[16px] border-rose-400 max-h-[85vh] overflow-y-auto"
            >
              <h3 className="font-serif text-3xl lg:text-4xl mb-8 text-rose-800 text-center drop-shadow-lg">{selectedLetter.title}</h3>
              <p className="font-medium text-xl lg:text-2xl text-gray-700 italic leading-relaxed text-center px-4">
                {selectedLetter.content}
              </p>
              <button 
                onClick={() => setSelectedLetter(null)} 
                className="mt-12 w-full py-5 bg-gradient-to-r from-rose-400 to-pink-400 text-white font-bold uppercase tracking-wider text-lg rounded-2xl hover:from-rose-500 hover:to-pink-500 shadow-xl hover:shadow-rose-500/50 transition-all duration-300"
              >
                Close Letter 💌
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const GrowthAndFuture = () => (
  <section className="py-28 px-8 lg:px-20 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-xl p-12 lg:p-16 rounded-[3rem] shadow-2xl border border-rose-100/50"
    >
      <h3 className="text-4xl font-serif mb-12 flex items-center gap-4 text-gray-800 drop-shadow-lg">
        <ListChecks className="text-rose-400 w-12 h-12" /> Future Dreams
      </h3>
      {["Graduation Day Photo Together 💞", "Holding each other hands again🤝🧑‍🤝‍🧑 " , " Cooking chicken for just you again 🍗","NEW Start Fancy Dinner Date ✨", "Setting on the front seats again in rudras car 🚗", "Sunset Without Phones from the bridge 🌅", "Our First Big Trip ✈️"].map((item, i) => (
        <div key={i} className="flex items-center gap-6 mb-8 text-xl text-gray-600 border-l-6 border-rose-200 pl-6 py-4 bg-rose-50/50 rounded-2xl hover:bg-rose-100 transition-all">
          <div className="w-3 h-3 bg-gradient-to-r from-rose-400 to-pink-400 rounded-full shadow-md" />
          {item}
        </div>
      ))}
    </motion.div>
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white/80 backdrop-blur-xl p-12 lg:p-16 rounded-[3rem] shadow-2xl border border-rose-100/50"
    >
      <h3 className="text-4xl font-serif mb-12 flex items-center gap-4 text-gray-800 drop-shadow-lg">
        <CheckCircle className="text-emerald-500 w-12 h-12" /> My Transformation
      </h3>
      {[
        { before: "Hiding small mistakes 😔", after: "Complete transparency 💯 . Kuch chuppane jesa hai hi nahi or na hi kabhi bhi mera phone lene sse mana karuga " },
        { before: "Getting defensive", after: "Active listening 👂. Sari baat sunuga , bina baat ke kya me kabhi gussa nahi karuga" },
        { before: "Taking time for granted", after: "Cherishing every moment ⏳ . sare movements jo tumko ache lagte hai sath me feel karege beth kar " }
      ].map((item, i) => (
        <div key={i} className="mb-10 pb-8 border-b-2 border-gray-100 last:border-b-0">
          <div className="flex items-center gap-3 text-lg text-red-500 font-bold uppercase mb-3">
            <Trash2 size={20} /> Before: {item.before}
          </div>
          <div className="flex items-center gap-3 text-2xl text-emerald-600 font-serif font-semibold bg-emerald-50/60 p-6 rounded-2xl shadow-inner">
            <ArrowRight size={24} className="text-emerald-500" /> Now: {item.after}
          </div>
        </div>
      ))}
    </motion.div>
  </section>
);

const SorryJar = () => {
  const [message, setMessage] = useState("Tap for a promise...");
  const [isOpen, setIsOpen] = useState(false);
  const apologies = [
    "I'm sorry for breaking your trust. I'll rebuild it stronger. Itna strong rebuild hoga ki kabhi tutne ki nobat bhi nahi aegi ",
    "I promise to be your safe place again. Wahi sari cheeje dunga jo tumne mujhse kabhi boli thi . ",
    "Your peace > my ego, always. Ye toh starting se hi hai , bss kabhi kabhi me natanki baan jata hu "
  ];

  const handleJarClick = () => {
    const randomMsg = apologies[Math.floor(Math.random() * apologies.length)];
    setMessage(randomMsg);
    setIsOpen(true);
    setTimeout(() => setIsOpen(false), 4000);
  };

  return (
    <section className="py-32 text-center bg-gradient-to-b from-rose-50/60 to-pink-50/40 relative overflow-hidden">
      <h3 className="text-5xl md:text-6xl font-serif text-rose-800 mb-20 drop-shadow-2xl">Jar of Healing Promises 💖</h3>
      <div className="relative inline-block mx-auto">
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, y: 0, scale: 0.8 }} 
              animate={{ opacity: 1, y: -140, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -top-32 left-1/2 -translate-x-1/2 bg-gradient-to-r from-rose-400 to-pink-400 px-12 py-8 rounded-3xl shadow-2xl text-white text-xl font-serif italic z-20 w-96 backdrop-blur-md border-4 border-white/30"
            >
              "{message}"
            </motion.div>
          )}
        </AnimatePresence>
        <motion.div 
          whileHover={{ scale: 1.08, rotate: [0, -5, 5, 0] }} 
          whileTap={{ scale: 0.95 }}
          onClick={handleJarClick}
          className="cursor-pointer relative z-10 inline-block"
        >
          <div className="w-52 h-64 bg-gradient-to-b from-white/60 to-white/20 backdrop-blur-2xl rounded-b-[4rem] rounded-t-3xl border-8 border-white/70 shadow-2xl flex items-center justify-center p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-rose-400/20 to-transparent rounded-b-[4rem] rounded-t-3xl" />
            <Heart className="text-rose-500 z-10 animate-pulse w-24 h-24" fill="currentColor" />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-24 h-2 bg-gradient-to-r from-rose-300 to-pink-300 rounded-full shadow-md" />
          </div>
        </motion.div>
      </div>
      <p className="mt-16 text-rose-400 text-2xl italic font-medium tracking-wider">
        Every tap reveals my commitment
      </p>
    </section>
  );
};

const Hero = () => (
  <section className="relative h-screen flex flex-col items-center justify-center text-center overflow-hidden bg-gradient-to-br from-rose-400/30 via-pink-500/20 to-purple-500/10">
    <FloatingHearts />
    <div className="absolute inset-0 bg-black/40 z-10" />
    <div 
      className="absolute inset-0 bg-cover bg-center z-0 scale-110"
      style={{ 
        backgroundImage: 'url("https://images.unsplash.com/photo-1494972308805-463bc619d34e?q=80&w=1920&auto=format&fit=crop")' 
      }}
    />
    <div className="z-20 text-white px-8 max-w-4xl mx-auto">
      <motion.p 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="text-2xl md:text-3xl font-light tracking-[0.4em] uppercase mb-8 drop-shadow-2xl"
      >
        To My One True Love
      </motion.p>
      <motion.h1 
        initial={{ opacity: 0, scale: 0.85 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ delay: 0.4, duration: 1.2 }}
        className="text-6xl md:text-8xl lg:text-[10rem] font-serif mb-12 leading-none drop-shadow-[0_25px_50px_rgba(0,0,0,0.3)]"
      >
        I Miss You
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 1 }}
        className="text-2xl md:text-4xl font-light italic max-w-3xl mx-auto leading-relaxed drop-shadow-xl"
      >
        "Some love stories are worth every fight. Ours is my favorite chapter."
      </motion.p>
    </div>
    <motion.div 
      animate={{ y: [0, 15, 0] }} 
      transition={{ repeat: Infinity, duration: 2 }} 
      className="absolute bottom-20 z-20"
    >
      <p className="text-white/90 text-lg tracking-widest uppercase mb-4">Keep Scrolling ↓</p>
      <Heart className="w-8 h-8 mx-auto text-white animate-bounce" fill="currentColor" />
    </motion.div>
  </section>
);

// --- COMPLETE APP ---
export default function App() {
  return (
     <div className="bg-gradient-to-br from-rose-50 via-pink-25 to-rose-100 min-h-screen font-sans selection:bg-gradient-to-r from-rose-400 to-pink-400 selection:text-white relative overflow-x-hidden">
      
      <Hero />

      <MoodSync />

      <LetterAndQuietSpace />
      
      

      <section className="py-32 px-8 lg:px-24 max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="text-6xl lg:text-7xl font-serif text-rose-800 mb-8 drop-shadow-2xl">Our Beautiful Memories</h2>
          <div className="w-48 h-2 bg-gradient-to-r from-rose-400 to-pink-400 mx-auto rounded-full shadow-xl" />
        </div>
        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-2 bg-gradient-to-b from-rose-300 to-pink-300 hidden xl:block z-0" />
          {memories.map((memory, index) => (
            <TimelineItem key={memory.id} data={memory} index={index} />
          ))}
        </div>
      </section>

      <OpenWhen />
      
      <LoveGenerator />

      <GrowthAndFuture />

      <PolaroidGallery/>

      <section className="py-32 px-12 lg:px-32 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-6xl lg:text-7xl font-serif text-rose-800 mb-8 drop-shadow-2xl">My Sacred Promises To You</h2>
          <p className="text-2xl text-gray-600 max-w-4xl mx-auto italic">Watch me prove these with every action</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
          {promises.map((promise) => (
            <PromiseCard key={promise.id} data={promise} />
          ))}
        </div>
      </section>

      <SorryJar />

      <LoveCoupons />

      <footer className="py-32 px-12 lg:px-32 text-center relative overflow-hidden bg-gradient-to-t from-rose-500/20 via-transparent to-transparent backdrop-blur-sm">
        <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent" />
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <Heart className="mx-auto text-rose-500 w-28 h-28 mb-12 animate-pulse drop-shadow-2xl" fill="currentColor" />
          <h2 className="text-6xl lg:text-7xl font-serif text-rose-800 mb-12 drop-shadow-2xl">Forever Yours</h2>
          <p className="text-2xl md:text-3xl text-gray-700 italic mb-16 max-w-3xl mx-auto leading-relaxed px-8">
            "I'm ready whenever your heart is. No rush, just endless love waiting."
          </p>
          <motion.a 
            whileHover={{ scale: 1.08 }} 
            whileTap={{ scale: 0.98 }}
            href="https://wa.me/7877080701" 
            className="inline-flex items-center gap-5 px-16 py-8 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white rounded-4xl font-bold text-2xl shadow-2xl hover:shadow-rose-500/50 transition-all duration-500 tracking-wide backdrop-blur-sm border-4 border-white/30"
          >
            <MessageCircle size={36} />
            Let's Talk Again 💬
          </motion.a>
          <p className="mt-20 text-rose-400/90 text-xl md:text-2xl italic font-semibold pt-12 border-t-2 border-rose-200/50 mx-auto max-w-2xl">
            Every heartbeat here belongs to you 💕
          </p>
        </motion.div>
      </footer>
    </div>
  );
}
