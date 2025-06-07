import React, { Suspense } from "react";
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

const General = () => {
  const scrollToBook = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Sanitization & Disinfection Services – Safe, Reliable & Affordable | Entomon Pest Solution</title>
        <meta name="description" content="Professional sanitization and disinfection services in Pune. Safe, non-toxic, and effective for homes, offices, and commercial spaces. Book your service today!" />
      </Helmet>

      {/* ServiceBookForm at the top */}
      <div className="max-w-2xl md:max-w-4xl mx-auto mb-8">
        <Suspense fallback={<div className="text-center py-8">Loading booking form...</div>}>
          <ServiceBookForm />
        </Suspense>
      </div>

      <section className="bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Sanitization" style={{ fontSize: "2.5rem", lineHeight: 1 }} className="mb-2">🧼</span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Sanitization &amp; Disinfection Services – Safe, Reliable &amp; Affordable
          </h1>
        </div>
        <p className="mb-4 text-sm sm:text-base md:text-lg text-gray-900 text-left font-medium max-w-xs sm:max-w-md lg:max-w-2xl leading-relaxed">
          Protect Your Space with Professional Sanitization by Entomon Pest Solution Pvt. Ltd.<br />
          Looking for sanitation services near me that are effective, affordable, and safe for your environment? We offer advanced sanitization and disinfection services for homes, offices, industrial units, and commercial spaces in and around Pune.
        </p>
        <p className="text-sm sm:text-base text-gray-700 text-center font-medium max-w-md mx-auto">
          100% Non-Toxic &amp; Safe | Hospital-Grade Disinfectants | Same-Day Service
        </p>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">🦠 Why Choose Professional Sanitization?</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800 font-medium">
          <li>Even the cleanest spaces harbor hidden germs</li>
          <li>Regular cleaning is not enough—professional disinfection ensures safety from harmful microbes</li>
          <li>Ideal for homes after illness recovery or pest treatment</li>
          <li>Offices, gyms, schools, daycares, warehouses, hotels, restaurants, salons, vehicles &amp; public transport</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">🛠️ Our Disinfection Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>
            <span className="font-semibold">Site Evaluation:</span> We assess your property type and layout for custom sanitization.
          </li>
          <li>
            <span className="font-semibold">Full-Surface Treatment:</span> Using foggers, sprays, and misting machines, we disinfect all contact surfaces—doors, handles, switches, desks, etc.
          </li>
          <li>
            <span className="font-semibold">Touchpoint Cleaning:</span> Extra attention is given to high-contact areas like lifts, toilets, and electronics.
          </li>
          <li>
            <span className="font-semibold">Post-Service Report:</span> We provide service documentation and future hygiene guidelines.
          </li>
        </ol>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">🧪 Why Entomon for Sanitation?</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800 font-medium">
          <li>✅ Non-toxic, WHO &amp; ICMR-recommended disinfectants</li>
          <li>✅ Trained and certified hygiene specialists</li>
          <li>✅ PPE-equipped staff and touchless service</li>
          <li>✅ Affordable packages starting at ₹5,000</li>
          <li>✅ Available for emergency or scheduled service</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">📍 Where We Work</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>Sanitization services in Pune: Narayan Peth, Baner, Wakad, Kothrud, Hadapsar, and nearby locations</li>
          <li>Searching for “office disinfection services near me” or “home sanitization in Pune”? We’re just a call away</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">📞 Book Your Sanitation Service Now!</h2>
        <ul className="ml-2 mb-2 text-xs sm:text-base text-gray-800">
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
        <h2 className="text-xl sm:text-2xl font-bold text-black mb-4">Important Sanitization &amp; Disinfection FAQs</h2>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. What are charges for sanitization services in Pune?</h3>
          <p className="text-gray-700 mt-2 text-sm">Estimated charges for sanitization and disinfection services in Pune can vary depending upon the size of the property and the type of service required. Packages start from ₹5,000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. Why hire professional sanitization services?</h3>
          <p className="text-gray-700 mt-2 text-sm">Professional sanitization ensures thorough disinfection using certified chemicals and equipment, reducing the risk of infection and maintaining a safe environment for your family, staff, or customers.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. How long does the effect of sanitization last?</h3>
          <p className="text-gray-700 mt-2 text-sm">The duration depends on usage and exposure. For high-traffic areas, regular sanitization is recommended. Our team can advise on the best schedule for your needs.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. Is the process safe for children and pets?</h3>
          <p className="text-gray-700 mt-2 text-sm">Yes, we use non-toxic, hospital-grade disinfectants that are safe for children, pets, and sensitive individuals when used as directed.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. What should I do before and after sanitization?</h3>
          <p className="text-gray-700 mt-2 text-sm">Before service, clear clutter and secure food items. After service, allow surfaces to dry and follow any specific instructions provided by our team for best results.</p>
          <hr className="mt-6 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-xl sm:text-2xl font-bold text-black mb-4'>Local Sanitization Services in Pune Near Me :</h3>
          <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <li key={location}>
                <Link
                  onClick={scrollToBook}
                  className="text-blue-700 text-sm underline focus:outline-green-700"
                  to={`/sanitizationp/${location}`}
                  aria-label={`Sanitization Service in ${location.replace(/-/g, ' ')}`}
                >
                  Sanitization Service in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default General;
