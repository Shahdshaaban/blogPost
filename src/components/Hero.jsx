import { useState } from "react";

function Hero() {
  return (
    <div className="bg-gradient-to-b from-[#202057] to-[#ffffff] py-40 text-center mt-16 px-5">
      <h1 className="py-8 text-7xl font-sans font-black text-[#F2F0EF]">
        My Personal Blog
      </h1>
      <p className="pb-5  text-[#F2F0EF] font-semibold mt-4 text-2xl max-w-3xl mx-auto">
        Sharing thoughts and tips on technology, exciting travel adventures, and
        delicious culinary experiences from around the world.
      </p>
      <button className="mt-8 px-6 py-3 bg-[#143A78] hover:bg-[#1A4A96] scale-100  hover:scale-110 text-white text-lg rounded-xl shadow-md transition-transform">
        Get Started
      </button>
    </div>
  );
}

export default Hero;
