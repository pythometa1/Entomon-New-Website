import React from "react";


const ThankYou = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-200">
      <div
        className="max-w-xl w-full p-8 sm:p-10 bg-white rounded-2xl shadow-2xl border border-green-200 mx-4 sm:mx-0"
      >
        
        <h2 className="text-4xl sm:text-5xl font-extrabold text-green-700 text-center mb-2 tracking-tight">
          Thank You!
        </h2>
        <p className="text-xl sm:text-2xl text-gray-700 text-center font-medium mb-6">
          Your request has been received successfully.
        </p>
        <div className="flex justify-center mb-6">
          <svg
            className="w-16 h-16 text-green-400 animate-bounce"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <p className="text-2xl sm:text-3xl text-green-800 text-center font-bold mb-6 flex flex-col items-center">
          <span className="inline-flex items-center gap-2">
            
           Say Goodbye To Pests, Hello To Peace Of Mind!
          </span>
          <span className="text-lg sm:text-xl text-gray-600 font-medium mt-2 animate-fade-in">
            Our expert team will reach out soon to make your space pest-free and comfortable.
          </span>
        </p>
        <div className="flex justify-center mt-8">
          <a
            href="/"
            className="inline-block px-6 py-3 bg-green-600 text-white rounded-full font-bold text-lg shadow-md hover:bg-green-700 transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;
