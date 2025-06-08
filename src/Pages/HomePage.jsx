import React from "react";

const HomePage = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 5,
      behavior: "smooth",
    });
  };

  const options = [
    {
      title: "24/7 Availability",
      description:
        "Our pest control services are available around the clock to address your needs.",
    },
    {
      title: "Professional Team",
      description:
        "We have a team of experienced and certified pest control experts.",
    },
    {
      title: "Eco-Friendly Solutions",
      description:
        "Our pest control methods are safe for the environment and your family.",
    },
    {
      title: "Affordable Pricing",
      description:
        "We offer competitive pricing and special discounts on our services.",
    },
  ];

  return (
    <div>
      <section className="py-6 sm:py-10">
        <div className="max-w-screen-xl mx-auto px-2 sm:px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-8 text-green-800 font-serif tracking-tight drop-shadow-lg">
            Why Choose Us?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {options.map((option, index) => (
              <div
                key={index}
                className="bg-white/90 border border-green-100 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 ease-in-out transform hover:-translate-y-2 hover:scale-105 flex flex-col items-center"
              >
                <div className="mb-4 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-green-200 via-green-100 to-green-50 shadow">
                  <span className="text-green-700 text-2xl font-bold">
                    {index === 0 && "🕑"}
                    {index === 1 && "👨‍🔬"}
                    {index === 2 && "🌱"}
                    {index === 3 && "💸"}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-2 text-green-700 font-serif">
                  {option.title}
                </h3>
                <p className="text-gray-700 text-base sm:text-lg font-sans">
                  {option.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
