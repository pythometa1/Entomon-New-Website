import React, { useState, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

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

const Ant = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleReadMore = () => setIsExpanded(!isExpanded);

  const scrollToTopBook = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Best Ant Pest Control Services in Pune</title>
        <meta name="description" content="Professional ant extermination and pest control services near you. Get rid of ants with our affordable and efficient solutions. Contact us for a free quote and schedule your home inspection today." />
      </Helmet>

    {/* ServiceBookForm at the top for both mobile and desktop */}
      <div className="max-w-2xl md:max-w-4xl mx-auto mb-8">
        <Suspense fallback={<div className="text-center py-8">Loading booking form...</div>}>
          <ServiceBookForm />
        </Suspense>
      </div>
      

      <section className="bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Ant" style={{ fontSize: "2.5rem", lineHeight: 1 }} className="mb-2">🐜</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Best Ant Pest Control Services in Pune
          </h1>
        </div>
        <p className="mb-4 text-lg sm:text-xl md:text-2xl text-gray-900 text-left font-medium max-w-xs sm:max-w-md lg:max-w-2xl mx-auto leading-relaxed">
          Are ants invading your home or office in Pune? You're not alone! Ant infestations are common in Baner, Kharadi, Wakad, Hinjewadi, Hadapsar, Pimpri-Chinchwad, Viman Nagar & more.
          <span className="font-semibold text-green-700">
            Our expert ant pest control services in Pune offer fast, affordable, and long-lasting solutions.
          </span>
        </p>
        <p className="text-lg sm:text-xl text-gray-700 text-center font-medium max-w-md mx-auto">
          100% Safe &amp; Herbal | Odourless Gel &amp; Spray | Same-Day Service
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">✅ Why Choose Our Ant Control in Pune?</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800 font-medium">
          <li>100% Safe &amp; Herbal Ant Treatment</li>
          <li>Odourless Gel &amp; Spray Options Available</li>
          <li>Same-Day Ant Removal Service</li>
          <li>Affordable Packages for 1BHK to Villas</li>
          <li>Trained, Verified &amp; Certified Pest Control Technicians</li>
          <li>AMC (Annual Maintenance Contracts) Available</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📍 Ant Pest Control Services Available in:</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>Ant Control in Baner</li>
          <li>Ant Pest Control in Wakad</li>
          <li>Ant Removal Services in Kharadi</li>
          <li>Hinjewadi &amp; Hadapsar Ant Treatment</li>
          <li>PCMC, Pimpri, Chinchwad, and Viman Nagar Coverage</li>
          <li>And all surrounding areas in Pune</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🧪 Our 3-Step Ant Control Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>
            <span className="font-semibold">Site Inspection:</span> Our technician visits your location and identifies the infested areas.
          </li>
          <li>
            <span className="font-semibold">Treatment:</span> Using safe chemicals and eco-friendly gel baiting methods, we eliminate ants from kitchens, bathrooms, and other zones.
          </li>
          <li>
            <span className="font-semibold">Post-Treatment Support:</span> We provide do's and don'ts to avoid future infestations and follow-up as required.
          </li>
        </ol>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">💬 Common Ant Complaints We Solve</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>Ants in kitchen cabinets</li>
          <li>Ant nests in bathroom drains</li>
          <li>Carpenter ant infestations</li>
          <li>Ant trails in food storage areas</li>
          <li>Health risks due to ant contamination</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">💲 Ant Control – Transparent & Fair Pricing</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border text-lg sm:text-xl md:text-2xl">
            <thead>
              <tr className="bg-green-50">
                <th className="border px-2 py-1">Property Type</th>
                <th className="border px-2 py-1">One-Time Service</th>
                <th className="border px-2 py-1">3-Month AMC</th>
                <th className="border px-2 py-1">1-Year AMC</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-2 py-1">1BHK</td>
                <td className="border px-2 py-1">₹799</td>
                <td className="border px-2 py-1">₹1299</td>
                <td className="border px-2 py-1">₹1999</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">2BHK</td>
                <td className="border px-2 py-1">₹999</td>
                <td className="border px-2 py-1">₹1599</td>
                <td className="border px-2 py-1">₹2499</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">3BHK</td>
                <td className="border px-2 py-1">₹1199</td>
                <td className="border px-2 py-1">₹1899</td>
                <td className="border px-2 py-1">₹2999</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">Commercial</td>
                <td className="border px-2 py-1">Custom Quote</td>
                <td className="border px-2 py-1">Custom</td>
                <td className="border px-2 py-1">Custom</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🕐 When Should You Book Ant Control?</h2>
        <ul className="list-disc ml-5 mb-3 text-lg sm:text-xl text-gray-800">
          <li>You’ve spotted more than a few ants in a day</li>
          <li>You notice ant trails or nests</li>
          <li>After monsoon season starts</li>
          <li>You’re moving into a new home or office</li>
          <li>You run a food or health-related business</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📞 Book Ant Pest Control in Pune Today!</h2>
        <ul className="ml-2 mb-2 text-lg sm:text-xl text-gray-800">
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="inline-block mr-1" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.24 1.01l-2.2 2.2z"/>
              </svg>
              Call Us:
            </span>
            <a
              href="tel:+918010281236"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition"
              aria-label="Call Us"
            >
              +91-8010281236
            </a>
          </li>
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="inline-block mr-1" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12a11.93 11.93 0 003.48 8.52l-2.2 6.4a1 1 0 001.28 1.28l6.4-2.2A11.93 11.93 0 0012 24c6.63 0 12-5.37 12-12 0-3.19-1.24-6.19-3.48-8.52zM12 22a9.93 9.93 0 01-5.29-1.53l-.38-.23-4.77 1.64 1.64-4.77-.23-.38A9.93 9.93 0 012 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.8c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.41-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.19.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.36-.01-.56-.01s-.52.07-.8.34c-.28.28-1.07 1.05-1.07 2.56 0 1.5 1.09 2.95 1.24 3.16.15.21 2.15 3.28 5.22 4.47.73.29 1.3.46 1.75.59.74.21 1.41.18 1.94.11.59-.08 1.81-.74 2.07-1.46.26-.72.26-1.34.18-1.46-.08-.12-.25-.19-.53-.33z"/>
              </svg>
              WhatsApp Booking:
            </span>
            <a
              href="https://api.whatsapp.com/send?phone=918010281236"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 underline font-semibold hover:text-green-800 transition"
              aria-label="WhatsApp Booking"
            >
              +91-8010281236
            </a>
          </li>
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold">Online Booking:</span>
            <Link
              to="/contact"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition ml-2"
              aria-label="Click Here to Book Now"
              onClick={scrollToTopBook}
            >
              Click Here to Book Now
            </Link>
          </li>
        </ul>
      </section>

      <div className="max-w-2xl md:max-w-5xl mx-auto p-2 sm:p-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">Important Ant Control FAQs</h2>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. What are charges for ant control services in Pune?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Estimated charges for ant control services in Pune can vary depending upon factors such as the size of the property and the severity of the infestation. It may range from Rs 1500 to Rs 10,000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. Why hiring ant control services in Pune is imperative?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Ants can quickly become a nuisance in your home, contaminating food and surfaces. Some species can also cause structural damage. Hiring professional ant control services ensures effective eradication of ants and helps prevent future infestations.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. What are estimated charges for ant inspection in Pune?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">The estimated charges for ant inspection services in Pune can range from Rs 800 to Rs 3000, depending on the size of the property and the complexity of the inspection.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. How long does ant treatment last?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">The effectiveness of ant treatment can vary depending on factors such as the type of treatment used, the species of ants, and environmental conditions. Typically, ant treatments can last from several weeks to several months.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. Is ant treatment safe for pets and children?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">Professional ant treatments are generally safe for pets and children when applied according to the manufacturer's instructions. However, it's essential to follow any precautions advised by the pest control provider to ensure safety.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-xl sm:text-2xl font-semibold text-green-700">Q. How can I prevent ant infestation in my home?</h3>
          <p className="text-lg sm:text-xl text-gray-700 mt-2">To prevent ant infestation, seal entry points, eliminate food sources, keep your home clean and dry, and address any moisture issues. Regular inspections and maintenance can also help detect and prevent ant problems.</p>
          <hr className="mt-6 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-2xl sm:text-3xl font-bold text-black mb-4'>Local Ant Control in Pune Near Me :</h3>
          <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <li key={location}>
                <Link
                  onClick={scrollToTopBook}
                  className="text-lg sm:text-xl underline font-semibold text-blue-700 focus:outline-green-700"
                  to={`/antp/${location}`}
                  aria-label={`Ant Control in ${location.replace(/-/g, ' ')}`}
                >
                  Ant Control in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default Ant;
