import { Link } from "react-router-dom";
import ServiceBookForm from "./ServiceBookForm";

const locations = [
  'Aundh-pune', 'hinjewadi-pune', 'wakad-pune', 'hadapsar-pune', 'pimpri-chinchwad-pune', 'bavdhan-pune',
  'chandan-nagar-pune', 'boat-club-road-pune', 'shivajinagar-pune', 'sangvi-pune', 'nigdi-pune', 'koregaon-park-pune',
  'bibvewadi-pune', 'bhugaon-pune', 'ambegaon-budruk-pune', 'bhukum-pune', 'dhankawadi-pune', 'kalewadi-pune',
  'kasarwadi-pune', 'maan-pune', 'moshi-pune', 'phugewadi-pune', 'magarpatta-pune', 'kothrud-pune', 'vishranthwadi-pune',
  'wagholi-pune', 'baner-pune', 'kondhwa-pune', 'katraj-pune', 'karve-nagar-pune', 'kalyani-nagar-pune', 'undri-pune',
  'keshav-nagar-pune', 'mundhwa-pune', 'dhanori-pune', 'dhayari-pune', 'fursungi-pune', 'ghorpadi-pune', 'khadki-pune',
  'pimple-nilakh-pune', 'tathawade-pune', 'thergaon-pune', 'yerwada-pune', 'kharadi-pune', 'pimple-gurav-pune',
  'pimple-saudagar-pune', 'viman-nagar-pune', 'senapati-bapat-road-pune', 'ravet-pune', 'erandwane-pune', 'phursungi-pune',
  'model-colony-pune', 'talawade-pune', 'wadgaon-sheri-pune', 'vishal-nagar-pune', 'lohagaon-pune', 'manjri-pune',
  'pashan-pune', 'sus-pune', 'balewadi-pune', 'warje-pune', 'bhosari-pune', 'chakan-pune', 'dapodi-pune'
];

const Termite = () => {
  const scrollToTopBook = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8 bg-gray-50 min-h-screen">
      <ServiceBookForm />

      <section className="bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Termite" style={{ fontSize: "2.5rem", lineHeight: 1 }} className="mb-2">🐜</span>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Best Termite Treatment Services in Pune
          </h1>
        </div>
        {/* Move LCP element up, optimize classes */}
        <p className="mb-4 text-sm sm:text-base md:text-lg text-gray-900 text-left font-medium max-w-xs sm:max-w-md lg:max-w-2xl mx-auto leading-relaxed">
          Worried about termites damaging your property in Pune? You’re not alone. Termite infestations silently destroy wooden furniture, doors, and even structural components.
          <span className="font-semibold text-green-700">
            Our expert termite control services in Pune offer long-lasting protection in Baner, Kharadi, Wakad, Hinjewadi, Hadapsar, Pimpri-Chinchwad, Viman Nagar &amp; more.
          </span>
        </p>
        <p className="text-sm sm:text-base text-gray-700 text-center font-medium max-w-md mx-auto">
          100% Guaranteed Protection | Odourless & Safe | Same-Day Service
        </p>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">✅ Why Choose Our Termite Control in Pune?</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800 font-medium">
          <li>Certified Pest Control Professionals</li>
          <li>Odourless, Non-Toxic &amp; Government-Approved Chemicals</li>
          <li>Pre &amp; Post Construction Termite Treatment Available</li>
          <li>Safe for Children, Pets &amp; Plants</li>
          <li>AMC Options for Long-Term Termite Protection</li>
          <li>Advanced Drilling &amp; Injection Method</li>
          <li>Same-Day Service Available</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">📍 Termite Pest Control Services Across Pune</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>Termite Control in Baner</li>
          <li>Termite Treatment in Kharadi</li>
          <li>Termite Pest Control in Wakad</li>
          <li>Hinjewadi &amp; Hadapsar Termite Protection</li>
          <li>PCMC, Pimpri, Chinchwad &amp; Viman Nagar Termite Experts</li>
          <li>And all surrounding localities in Pune</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">🧪 Our 3-Step Anti-Termite Treatment Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>
            <span className="font-semibold">Thorough Site Inspection:</span> Our pest control technician inspects woodwork, soil contact points, and foundation areas using advanced detection tools.
          </li>
          <li>
            <span className="font-semibold">Chemical Treatment:</span> We use WHO-certified and eco-safe termiticides through injection into walls, flooring, and wood fixtures to form a protective barrier.
          </li>
          <li>
            <span className="font-semibold">Post-Treatment Maintenance:</span> We provide maintenance tips, repair suggestions, and periodic AMC visits to ensure 100% termite eradication.
          </li>
        </ol>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">💬 Common Termite Complaints We Resolve</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>Hollow wooden furniture or flooring</li>
          <li>Visible mud tunnels on walls or corners</li>
          <li>Damaged paper, cardboard, or books</li>
          <li>Powdery residue around wooden structures</li>
          <li>Termites in cupboards or wardrobes</li>
          <li>Wood sounding hollow when tapped</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">💲 Termite Control – Transparent & Fair Pricing</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border text-xs sm:text-sm md:text-base">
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
                <td className="border px-2 py-1">₹1499</td>
                <td className="border px-2 py-1">₹1999</td>
                <td className="border px-2 py-1">₹2999</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">2BHK</td>
                <td className="border px-2 py-1">₹1799</td>
                <td className="border px-2 py-1">₹2299</td>
                <td className="border px-2 py-1">₹3499</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">3BHK</td>
                <td className="border px-2 py-1">₹1999</td>
                <td className="border px-2 py-1">₹2499</td>
                <td className="border px-2 py-1">₹3999</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">Villa / Bungalow</td>
                <td className="border px-2 py-1">Custom Quote</td>
                <td className="border px-2 py-1">Custom</td>
                <td className="border px-2 py-1">Custom</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">Commercial Property</td>
                <td className="border px-2 py-1">Custom Quote</td>
                <td className="border px-2 py-1">Custom</td>
                <td className="border px-2 py-1">Custom</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">🕐 When Should You Book Termite Control?</h2>
        <ul className="list-disc ml-5 mb-3 text-xs sm:text-base text-gray-800">
          <li>Buying or renting a new home or office</li>
          <li>After monsoon season begins</li>
          <li>Signs of mud tubes or hollow wood</li>
          <li>Pre-construction termite safety</li>
          <li>If you live near gardens or water-logged zones</li>
        </ul>

        <h2 className="text-base sm:text-lg font-bold text-green-700 mt-4 mb-2">📞 Book Termite Pest Control in Pune Today!</h2>
        <ul className="ml-2 mb-2 text-xs sm:text-base text-gray-800">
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
              className="hidden md:inline-block text-blue-700 underline font-semibold hover:text-green-700 transition ml-2"
              aria-label="Contact Us"
            >
              Contact Us
            </Link>
            <a
              href="/contact"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition ml-2 lg:hidden text-sm"
              style={{ minWidth: "auto" }}
              aria-label="Click Here to Book Now"
            >
              Click Here to Book Now
            </a>
          </li>
        </ul>
      </section>

      <div className="max-w-2xl md:max-w-5xl mx-auto p-2 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold text-black mb-4">Important Termite Control FAQs</h2>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. What are charges for termite control services in Pune?</h3>
          <p className="text-gray-700 mt-2 text-sm">Estimated charges for termite control services in Pune can be in the range of Rs 1200 to Rs 8200 depending upon the size of the property and level of infestation.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. Why hiring termite control services in Pune is imperative?</h3>
          <p className="text-gray-700 mt-2 text-sm">We at Get Termite Control are in the niche for several years. Hence, we completely understand the needs of professional termite control services. We understand well that termites are a nuisance. They are a great threat to health and are noted for damaging properties. So, it is imperative to hire professional termite control services in Pune to get rid of life-threatening termites.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. What are estimated charges for termite inspection in Pune?</h3>
          <p className="text-gray-700 mt-2 text-sm">The estimated charges for termite inspection services in Pune will vary based on the size of the property and the extent of the inspection required. It can range from Rs 500 to Rs 2000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. How long does termite treatment last?</h3>
          <p className="text-gray-700 mt-2 text-sm">The duration of termite treatment effectiveness can vary depending on factors such as the type of treatment used, the severity of the infestation, and environmental conditions. Generally, termite treatments can last anywhere from a few years to several years.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. Is termite treatment safe for pets and children?</h3>
          <p className="text-gray-700 mt-2 text-sm">Most termite treatments are formulated to be safe for pets and children when applied by trained professionals following recommended guidelines. However, it's essential to discuss any concerns with your termite control provider and take necessary precautions during and after the treatment.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-base sm:text-lg font-semibold text-green-700">Q. How can I prevent termite infestation in my home?</h3>
          <p className="text-gray-700 mt-2 text-sm">To prevent termite infestation, you can take measures such as eliminating moisture sources, sealing cracks and crevices, removing wood debris around the property, and scheduling regular termite inspections.</p>
          <hr className="mt-6 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-xl sm:text-2xl font-bold text-black mb-4'>Local Termite Control in Pune Near Me :</h3>
          <ul className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <li key={location}>
                <Link
                  onClick={scrollToTopBook}
                  className="text-blue-700 text-sm underline focus:outline-green-700"
                  to={`/ter/${location}`}
                  aria-label={`Termite Control in ${location.replace(/-/g, ' ')}`}
                >
                  Termite Control in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default Termite;
