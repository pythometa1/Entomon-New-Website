import React, { Suspense } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

import ServiceBookForm from "./ServiceBookForm";

const locations = [
  'Aundh-pune', 'hinjewadi-pune', 'wakad-pune', 'hadapsar-pune', 'pimpri-chinchwad-pune',
  'bavdhan-pune', 'chandan-nagar-pune', 'boat-club-road-pune', 'shivajinagar-pune', 'sangvi-pune',
  'nigdi-pune', 'koregaon-park-pune', 'bibvewadi-pune', 'bhugaon-pune', 'ambegaon-budruk-pune',
  'bhukum-pune', 'dhankawadi-pune', 'kalewadi-pune', 'kasarwadi-pune', 'maan-pune', 'moshi-pune',
  'phugewadi-pune', 'magarpatta-pune', 'kothrud-pune', 'vishranthwadi-pune', 'wagholi-pune',
  'baner-pune', 'kondhwa-pune', 'katraj-pune', 'karve-nagar-pune', 'kalyani-nagar-pune',
  'undri-pune', 'keshav-nagar-pune', 'mundhwa-pune', 'dhanori-pune', 'dhayari-pune', 'fursungi-pune',
  'ghorpadi-pune', 'khadki-pune', 'pimple-nilakh-pune', 'tathawade-pune', 'thergaon-pune',
  'yerwada-pune', 'kharadi-pune', 'pimple-gurav-pune', 'pimple-saudagar-pune', 'viman-nagar-pune',
  'senapati-bapat-road-pune', 'ravet-pune', 'erandwane-pune', 'phursungi-pune', 'model-colony-pune',
  'talawade-pune', 'wadgaon-sheri-pune', 'vishal-nagar-pune', 'lohagaon-pune', 'manjri-pune',
  'pashan-pune', 'sus-pune', 'balewadi-pune', 'warje-pune', 'bhosari-pune', 'chakan-pune', 'dapodi-pune'
];


const Fly = () => {
  const scrollToBook = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Fly & Flea Control Services – Fast, Safe & Guaranteed | Entomon Pest Solution</title>
        <meta name="description" content="Professional fly and flea control services in Pune. Safe, odorless, and effective pest control for homes and businesses. Book your inspection today!" />
      </Helmet>

      {/* ServiceBookForm at the top */}
      <div className="max-w-2xl md:max-w-4xl mx-auto mb-8">
        <Suspense fallback={<div className="text-center py-8">Loading booking form...</div>}>
          <ServiceBookForm />
        </Suspense>
      </div>

      <section className="bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Fly" style={{ fontSize: "3.5rem", lineHeight: 1 }} className="mb-2">🪰</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Fly &amp; Flea Control Services – Fast, Safe &amp; Guaranteed
          </h1>
        </div>
        <p className="mb-4 text-xl sm:text-2xl md:text-3xl text-gray-900 text-left font-medium max-w-xs sm:max-w-md lg:max-w-2xl leading-relaxed">
          Tired of Flies and Fleas? Let Entomon Pest Solution Handle It!<br />
          If you're looking for a fly or flea exterminator near me, your search ends here. At Entomon Pest Solution Pvt. Ltd., we provide professional fly and flea control services for homes, offices, warehouses, and commercial spaces across Pune and surrounding areas.
        </p>
        <p className="text-xl sm:text-2xl text-gray-700 text-center font-medium max-w-md mx-auto">
          100% Safe for Pets &amp; Kids | Odorless | Same-Day Service
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🔍 Why Worry About Flies &amp; Fleas?</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800 font-medium">
          <li>Flies carry harmful pathogens from waste to your food</li>
          <li>Fleas breed rapidly and cause skin irritations in humans and animals</li>
          <li>Increased fly activity indoors, especially near garbage or kitchens</li>
          <li>Small, itchy red bites—often on legs or feet</li>
          <li>Pets scratching more than usual</li>
          <li>Flea dirt (black specs) on bedding or fur</li>
          <li>Sightings of adult fleas on furniture, beds, or pet areas</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🛠️ Our Fly &amp; Flea Treatment Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>
            <span className="font-semibold">Thorough Inspection:</span> We inspect breeding sources—drains, trash bins, animal resting areas, and carpets.
          </li>
          <li>
            <span className="font-semibold">Targeted Treatment:</span> We use odorless spray, herbal repellents, and eco-friendly fogging to eliminate all life stages of flies and fleas.
          </li>
          <li>
            <span className="font-semibold">Sanitization &amp; Monitoring:</span> After treatment, we provide hygiene tips and optional follow-up visits.
          </li>
        </ol>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🧪 Why Choose Entomon?</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800 font-medium">
          <li>✅ Certified Fly &amp; Flea Control Specialists</li>
          <li>✅ 100% Safe for Pets, Kids, and Seniors</li>
          <li>✅ Odor-Free, Hassle-Free Treatment</li>
          <li>✅ Affordable Pricing Starting at ₹5,000</li>
          <li>✅ One-Time or Annual AMC Plans Available</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📍 Service Locations</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>Pune and suburban areas, including Baner, Narayan Peth, Deccan, Hadapsar, Pimpri-Chinchwad and more</li>
          <li>If you’re searching for "flea control near me" or "fly extermination near me", you’ve found your trusted pest solution partner</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📞 Book Your Fly &amp; Flea Inspection Now!</h2>
        <ul className="ml-2 mb-2 text-lg sm:text-xl text-gray-800">
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold flex items-center">📞 Call Us:</span>
            <a
              href="tel:+918010281236"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition"
              aria-label="Call Us"
            >
              +91-8010281236
            </a>
          </li>
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold flex items-center">📧 Email:</span>
            <a
              href="mailto:entomon.pestsolution@gmail.com"
              className="text-green-600 underline font-semibold hover:text-green-800 transition"
              aria-label="Email"
            >
              entomon.pestsolution@gmail.com
            </a>
          </li>
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold">Online Booking:</span>
            <Link
              to="/contact"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition ml-2"
              aria-label="Click Here to Book Now"
              onClick={scrollToBook}
            >
              Click Here to Book Now
            </Link>
          </li>
        </ul>
      </section>

      {/* FAQs Section */}
      <div className="max-w-2xl md:max-w-5xl mx-auto p-2 sm:p-6 mt-10">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">Important Fly &amp; Flea Control FAQs</h2>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. What are charges for fly &amp; flea control services in Pune?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Estimated charges for fly and flea control services in Pune can vary depending upon factors such as the size of the property and the severity of the infestation. It may range from Rs 1500 to Rs 10,000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. Why hiring fly &amp; flea control services in Pune is imperative?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Flies and fleas can quickly become a nuisance in your home, contaminating food, spreading diseases, and causing discomfort to pets and humans. Hiring professional pest control ensures effective eradication and helps prevent future infestations.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. What are estimated charges for fly &amp; flea inspection in Pune?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">The estimated charges for fly and flea inspection services in Pune can range from Rs 800 to Rs 3000, depending on the size of the property and the complexity of the inspection.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. How long does fly &amp; flea treatment last?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">The effectiveness of fly and flea treatment can vary depending on factors such as the type of treatment used, the species, and environmental conditions. Typically, treatments can last from several weeks to several months.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. Is fly &amp; flea treatment safe for pets and children?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Professional treatments are generally safe for pets and children when applied according to the manufacturer's instructions. However, always follow any precautions advised by the pest control provider to ensure safety.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. How can I prevent fly &amp; flea infestation in my home?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">To prevent infestation, seal entry points, eliminate food sources, keep your home clean and dry, and address any moisture issues. Regular inspections and maintenance can also help detect and prevent problems.</p>
          <hr className="mt-6 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-2xl sm:text-3xl font-bold text-black mb-4'>Local Fly &amp; Flea Control in Pune Near Me :</h3>
          <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <li key={location}>
                <Link
                  onClick={scrollToBook}
                  className="text-lg sm:text-xl underline font-semibold text-blue-700 focus:outline-green-700"
                  to={`/flyp/${location}`}
                  aria-label={`Fly & Flea Control in ${location.replace(/-/g, ' ')}`}
                >
                  Fly &amp; Flea Control in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default Fly;
