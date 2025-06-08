import React, { useRef, useState } from "react";

const reviews = [
  {
    name: "Kalpesh Divekar",
    text: "Entomon Pest Control Service in Pune provided excellent and effective treatment with noticeable results. Their team was professional, punctual, and ensured complete customer satisfaction.",
    rating: 5,
  },
  {
    name: "Shahid",
    text: "Provide very good service for cockroach pest control in my kitchen and bed bug for bedroom very helpful stuff and supportive people recommend pest control company",
    rating: 5,
  },
  {
    name: "Nitin Salve",
    text: "Excellent, Best treatment for cockroaches and Ant. We have seen best result. Person is also very helpful and polite by nature.",
    rating: 5,
  },
  {
    name: "Prasad Parekh",
    text: "Good service. Helped me in controlling bedbugs. Visited home after completion of treatment to see the results. Thank you",
    rating: 5,
  },
  {
    name: "Rakesh Sankh",
    text: "It's very good service for homies and it's very easy to kill cockroach and bed bugs",
    rating: 5,
  },
  {
    name: "Harshad Satre",
    text: "Best company for termites treatment. Firstly professionally analyzed the problem, provided quotation, after explanation they started treatment, drilled the wall, put chemicals within it.",
    rating: 5,
  },
  {
    name: "Swaraj Dhagde",
    text: "They gave me cockroach and bedbugs treatment, resultful and good service, 6-month warranty",
    rating: 5,
  },
  {
    name: "Siddharth Patil",
    text: "Excellent pest control service. Very supportive and knowledgeable staff. Best bed bug control service.",
    rating: 5,
  },
  {
    name: "Krushna Gavate",
    text: "Value for money services, best for termite. I just took services for my farmhouse for termite; very good quality.",
    rating: 5,
  },
  {
    name: "Sanjay Patil",
    text: "Best pest control service in Pune. I took service for cockroach and bed bugs. Very effective and resultful.",
    rating: 5,
  }
];

const Testimonial = () => {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);

  // Touch swipe handlers for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (diff > 50) {
      // Swipe right
      setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
    } else if (diff < -50) {
      // Swipe left
      setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
    }
    touchStartX.current = null;
  };

  // Arrow navigation for desktop
  const prevReview = () => setCurrent((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  const nextReview = () => setCurrent((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));

  return (
    <div className="container mx-auto px-2 py-10 sm:py-16">
      <section className="text-center">
        <h2 className="mb-8 text-3xl sm:text-4xl font-extrabold text-green-800 tracking-tight">
          <span className="inline-flex items-center gap-2">
            <svg className="w-8 h-8 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            Google Reviews
            <svg className="w-7 h-7 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
          </span>
        </h2>
        <div
          className="relative max-w-xl mx-auto"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Carousel arrows for desktop */}
          <button
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 bg-green-100 hover:bg-green-200 text-green-700 rounded-full p-2 shadow transition"
            onClick={prevReview}
            aria-label="Previous review"
            style={{ zIndex: 2 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 bg-green-100 hover:bg-green-200 text-green-700 rounded-full p-2 shadow transition"
            onClick={nextReview}
            aria-label="Next review"
            style={{ zIndex: 2 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
          {/* Review content */}
          <div className="flex flex-col items-center transition-all duration-500 ease-in-out min-h-[220px]">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(reviews[current].name)}&background=4ade80&color=fff&rounded=true&size=64`}
              alt={reviews[current].name}
              className="w-16 h-16 rounded-full border-2 border-green-300 shadow mb-2"
            />
            <div className="font-bold text-green-900 text-lg mb-1">{reviews[current].name}</div>
            <div className="flex justify-center mb-2">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  className={`w-5 h-5 ${i < reviews[current].rating ? "text-yellow-400" : "text-gray-300"}`}
                  fill="currentColor"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-700 text-base italic leading-relaxed text-center px-2">
              <svg className="w-5 h-5 inline-block text-green-300 mr-1 -mt-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.17 6A5.001 5.001 0 0 0 2 11c0 2.76 2.24 5 5 5v2c-3.87 0-7-3.13-7-7a7 7 0 0 1 7-7v2zm9.66 0A5.001 5.001 0 0 0 11.5 11c0 2.76 2.24 5 5 5v2c-3.87 0-7-3.13-7-7a7 7 0 0 1 7-7v2z"/>
              </svg>
              {reviews[current].text}
            </p>
          </div>
          {/* Dots navigation */}
          <div className="flex justify-center gap-2 mt-4">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${idx === current ? "bg-green-600" : "bg-green-200"} transition`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonial;