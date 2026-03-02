import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const weddingDate = new Date("April 26, 2026 11:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({});
  const [showButterfly, setShowButterfly] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setShowButterfly(false);
  }, 5000); // butterfly disappears after 5 sec
  
  return () => clearTimeout(timer);
}, []);
useEffect(() => {
  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);
}, []);
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = weddingDate - now;

      setTimeLeft({
        days: Math.max(Math.floor(distance / (1000 * 60 * 60 * 24)), 0),
        hours: Math.max(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)), 0),
        minutes: Math.max(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)), 0),
        seconds: Math.max(Math.floor((distance % (1000 * 60)) / 1000), 0),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#f3efe8] text-[#6e6259] relative overflow-hidden page-fade">
      {showButterfly && (
  <>
    <img src="/butterfly.png" className="butterfly-fly" />
    <img
      src="/butterfly.png"
      className="butterfly-fly"
      style={{ top: "55%", animationDelay: "1s" }}
    />
  </>
)}
      {/* Floral Corners */}
      <img src="/floral-corner.png" className="absolute top-0 left-0 w-40" />
      <img src="/floral-corner.png" className="absolute top-0 right-0 w-40 rotate-90" />
      <img src="/floral-corner.png" className="absolute bottom-0 left-0 w-40 -rotate-90" />
      <img src="/floral-corner.png" className="absolute bottom-0 right-0 w-40 rotate-180" />

      <div className="max-w-3xl mx-auto px-6 py-24 text-center relative">

        {/* Bismillah */}
        <img src="/bismillah.png" className="w-64 mx-auto mb-6" />

        <p className="italic mb-12 text-[#7a6c61]">
          “In the name of ALLAH, the most gracious and the most merciful”
        </p>

        {/* Floral Round AS */}
        <div className="relative mb-16">
          <img src="/floral-round.png" className="w-32 mx-auto" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              style={{ fontFamily: "Great Vibes" }}
              className="text-4xl text-[#b08d57]"
            >
              AS
            </span>
          </div>
        </div>

        {/* Names with Ring Background */}
        {/* Names Section */}
<div className="relative mb-20 text-center">

  {/* Invite Line */}
  <p
    style={{ fontFamily: "Great Vibes" }}
    className="text-3xl text-[#b08d57] mb-6"
  >
    We are pleased to invite you
  </p>

  {/* Rings Background */}
  <img
    src="/rings.png"
    className="absolute left-1/2 -translate-x-1/2 -bottom-40 w-70 opacity-20"
  />

  {/* Names */}
  <motion.h1
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1.5 }}
  className="text-4xl md:text-5xl font-serif text-[#b08d57] relative z-10 leading-snug"
>
  Abul Kalam <br />
  <span className="text-2xl text-[#7a6c61]">with</span> <br />
  Sofiya Fathima
</motion.h1>

</div>

        {/* Nikkah Section */}
        <h2 className="text-3xl font-serif text-[#b08d57] mb-4">
          Nikkah Ceremony
        </h2>

        <p className="mb-8">
          April 26, 2026 | Sunday | 11:00 AM
        </p>

        {/* Countdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {["days", "hours", "minutes", "seconds"].map((unit) => (
            <div
              key={unit}
              className="bg-white shadow-md rounded-lg p-6 border border-[#e8e4db]"
            >
              <p className="text-3xl font-bold text-[#b08d57]">
                {timeLeft[unit] || 0}
              </p>
              <p className="capitalize text-sm mt-2">{unit}</p>
            </div>
          ))}
        </div>

        <p
          style={{ fontFamily: "Great Vibes" }}
          className="text-3xl text-[#b08d57] mb-16"
        >
          We can’t celebrate without you
        </p>

        {/* Location */}
        <h2 className="text-3xl font-serif text-[#b08d57] mb-6">
          Location
        </h2>

        <p className="mb-6">
          S.M.P Mahal <br />
          Pallavaram-Thuraipakkam Rd <br />
          Chennai - 600043
        </p>

        <a
          href="https://www.google.com/maps/search/?api=1&query=SMP+Mahal+Chennai"
          target="_blank"
          className="inline-block mb-16 px-6 py-2 bg-[#b08d57] text-white rounded-full"
        >
          View Location
        </a>

        <p
          style={{ fontFamily: "Great Vibes" }}
          className="text-3xl text-[#b08d57]"
        >
          Save The Date
        </p>
      </div>

      {/* Islamic Couple anchored bottom right */}
      {/* <img
        src="/islamic-couple.png"
        className="absolute bottom-0 right-0 w-72 opacity-80 pointer-events-none"
      /> */}

    </div>
  );
}