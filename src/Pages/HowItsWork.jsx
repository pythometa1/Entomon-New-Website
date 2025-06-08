import React from 'react';
import { Helmet } from 'react-helmet';
import getQuoto from "../assets/HowitsWork/1.webp";
import Schedule from "../assets/HowitsWork/2.webp";
import HaveFun from "../assets/HowitsWork/havefun.webp";

function HowItsWork() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 flex flex-col">
      <Helmet>
        <title>How It Works | Entomon Pest Solutions</title>
      </Helmet>
      <div className="max-w-screen-xl w-full mx-auto px-2 sm:px-4 pt-0 flex-1 flex flex-col justify-center text-center">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-700 text-center mb-8 tracking-tight font-serif drop-shadow-lg">
          How It Works?
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          <div className="bg-white/90 border border-green-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-105 flex flex-col items-center">
            <div className="mb-4 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-green-200 via-green-100 to-green-50 shadow">
              <img src={getQuoto} alt="Contact Us" className="w-12 h-12 sm:w-16 sm:h-16" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-green-700 font-serif">
              Contact Us for Free Quotes
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-sans">
              Contact us and tell us about your actual requirements. You need pest control, cleaning, or sanitization service? Fill the enquiry form or make a phone call to us at <span className="text-green-600 font-semibold">8010281236</span> / <span className="text-green-600 font-semibold">8308342159</span>.
            </p>
          </div>
          <div className="bg-white/90 border border-green-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-105 flex flex-col items-center">
            <div className="mb-4 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-green-200 via-green-100 to-green-50 shadow">
              <img src={Schedule} alt="Schedule Home Inspection" className="w-12 h-12 sm:w-16 sm:h-16" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-green-700 font-serif">
              Schedule Home Inspection &amp; Service
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-sans">
              Choose the right date for a free home inspection. Experts will assess your home or office and develop a service plan accordingly. Get high-quality pest control, cleaning, and sanitization services done at your premise.
            </p>
          </div>
          <div className="bg-white/90 border border-green-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-105 flex flex-col items-center">
            <div className="mb-4 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-green-200 via-green-100 to-green-50 shadow">
              <img src={HaveFun} alt="Relax and Enjoy" className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl" />
            </div>
            <h2 className="text-lg sm:text-xl font-bold mb-2 text-green-700 font-serif">
              Rest Assured. Have Fun!
            </h2>
            <p className="text-gray-700 text-base sm:text-lg font-sans">
              Relax and have fun. You get the best pest control, cleaning, and sanitization services at cheaper rates. Rest assured, our trusted professionals will do the job right.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HowItsWork;
