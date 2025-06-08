import React, { useState, Suspense } from "react";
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

const BedBug = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const scrollToBook = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8 bg-gray-50 min-h-screen">
      <Helmet>
        <title>Bedbug Treatment Services – Effective & Affordable | Entomon Pest Solution</title>
        <meta name="description" content="Say goodbye to bed bugs with Entomon Pest Solution. Professional bed bug removal, safe for families and pets. Book inspection for Pune, Baner, Kothrud, Hinjewadi & more." />
      </Helmet>

      {/* ServiceBookForm at the top */}
      <div className="max-w-2xl md:max-w-4xl mx-auto mb-8">
        <Suspense fallback={<div className="text-center py-8">Loading booking form...</div>}>
          <ServiceBookForm />
        </Suspense>
      </div>

      <section className="bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Bedbug" style={{ fontSize: "3.5rem", lineHeight: 1 }} className="mb-2">🛏️</span>
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Bedbug Treatment Services – Effective &amp; Affordable
          </h1>
        </div>
        <p className="mb-4 text-lg sm:text-xl md:text-2xl text-gray-900 text-left font-medium max-w-xs sm:max-w-md lg:max-w-2xl leading-relaxed">
          Say Goodbye to Bed Bugs with Entomon Pest Solution Pvt. Ltd.
          Are you searching for a <span className="font-semibold text-green-700">bedbugs exterminator near me?</span> At Entomon Pest Solution, we specialize in bed bug removal with powerful, safe, and professional-grade solutions tailored to residential and commercial needs.
        </p>
        <p className="text-lg sm:text-xl text-gray-700 text-center font-medium max-w-md mx-auto">
          100% Safe &amp; Odorless | Child &amp; Pet Safe | Same-Day Service
        </p>

        <h2 className="text-lg sm:text-xl font-bold text-green-700 mt-4 mb-2">🔍 Signs You Need Bedbug Treatment</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800 font-medium">
          <li>Unexplained red bites or rashes after sleep</li>
          <li>Blood stains on pillows, sheets, or mattress seams</li>
          <li>Small dark spots (fecal matter) or molted skin in bed crevices</li>
          <li>Visible bedbugs in cracks, furniture joints, or clothing</li>
        </ul>

        <h2 className="text-lg sm:text-xl font-bold text-green-700 mt-4 mb-2">🛠️ Our Bed Bug Removal Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>
            <span className="font-semibold">Site Inspection:</span> Our pest control experts visit your location and inspect beds, sofas, and hiding spots.
          </li>
          <li>
            <span className="font-semibold">Targeted Treatment:</span> Using bed bug sprays, dust, and steam fumigation, we treat infested areas with precision.
          </li>
          <li>
            <span className="font-semibold">Follow-up Monitoring:</span> We recheck after treatment to ensure your space remains bed bug–free.
          </li>
        </ol>

        <h2 className="text-lg sm:text-xl font-bold text-green-700 mt-4 mb-2">🧪 Why Choose Us?</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800 font-medium">
          <li>✅ Trained &amp; Certified Technicians</li>
          <li>✅ Odorless, Child- &amp; Pet-Safe Chemicals</li>
          <li>✅ Same-Day Service Available</li>
          <li>✅ Guaranteed Bedbug Elimination</li>
          <li>✅ Affordable Bed Bug Control Starting ₹5,000</li>
        </ul>

        <h2 className="text-lg sm:text-xl font-bold text-green-700 mt-4 mb-2">📍 Service Areas</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>Bed bug treatment in Pune, Baner, Narayan Peth, Kothrud, Hinjewadi, and surrounding areas</li>
          <li>If you're looking for "bed bug control near me" – we’re just a call away</li>
        </ul>

        <h2 className="text-lg sm:text-xl font-bold text-green-700 mt-4 mb-2">📅 Schedule Your Inspection Today!</h2>
        <ul className="ml-2 mb-2 text-base sm:text-lg text-gray-800">
          <li className="flex items-center gap-2 mb-2">
            <span className="font-semibold flex items-center">
              📞 Call Us:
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
              📧 Email:
            </span>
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
        <h2 className="text-2xl sm:text-3xl font-bold text-black mb-4">Important Bed Bug Control FAQs</h2>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. What are charges for bed bug control services in Pune?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">Estimated charges for bed bug control services in Pune can vary depending upon factors such as the size of the property and the severity of the infestation. It may range from Rs 1500 to Rs 10,000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. Why hiring bed bug control services in Pune is imperative?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">Bed bugs can quickly become a nuisance in your home, causing discomfort and sleepless nights. Hiring professional bed bug control services ensures effective eradication of these pests and helps prevent future infestations.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. What are estimated charges for bed bug inspection in Pune?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">The estimated charges for bed bug inspection services in Pune can range from Rs 800 to Rs 3000, depending on the size of the property and the complexity of the inspection.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. How long does bed bug treatment last?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">The effectiveness of bed bug treatment can vary depending on factors such as the type of treatment used, the extent of the infestation, and environmental conditions. Typically, bed bug treatments can last from several weeks to several months.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. Is bed bug treatment safe for pets and children?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">Professional bed bug treatments are generally safe for pets and children when applied according to the manufacturer's instructions. However, it's essential to follow any precautions advised by the pest control provider to ensure safety.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-lg sm:text-xl font-semibold text-green-700">Q. How can I prevent bed bug infestation in my home?</h3>
          <p className="text-gray-700 mt-2 text-base sm:text-lg">To prevent bed bug infestation, regularly inspect and clean your home, especially beds and furniture, avoid bringing second-hand furniture without proper inspection, and maintain cleanliness. Regular inspections and maintenance can also help detect and prevent bed bug problems.</p>
          <hr className="mt-6 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-2xl sm:text-3xl font-bold text-black mb-4'>Local Bed Bug Control in Pune Near Me :</h3>
          <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <li key={location}>
                <Link
                  onClick={scrollToBook}
                  className="text-lg sm:text-base underline font-semibold text-blue-700 focus:outline-green-700"
                  to={`/bedbugp/${location}`}
                  aria-label={`Bed Bug Control in ${location.replace(/-/g, ' ')}`}
                >
                  Bed Bug Control in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default BedBug;
