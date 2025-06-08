import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";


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

const Mouse = () => {
  const scrollToTopBook = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="py-4 px-2 sm:px-4 md:py-8 md:px-8">
      <Helmet>
        <title>🐭 Best Mouse & Rodent Pest Control Services in Pune – Guaranteed Removal!</title>
        <meta name="description" content="Expert mouse and rodent pest control in Pune. Fast, humane, and guaranteed removal for homes and businesses. Book rodent control today!" />
        <meta name="keywords" content="local pest controllers near me, bedbugs exterminator near me, termite prevention treatment near me, carpenter ant specialist near me, certified pest control near me, closest pest control company, insect treatment companies near me, pest control baner, exterminator for skunks near me, bed bug fumigation services near me, organic pest management, mouse exterminator cost near me, pest control professional near me, outdoor exterminators near me, termite pest control in my area, pest control near me, pest exterminator near me, insect control near me, bug service near me, pest management near me, pest and rodent control near me, insect removal near me, exterminator pest control near me, exterminators close to me, pest control close to me, pest control exterminator near me, pest fumigation near me, near me pest control, pest insect control near me, pest control in near me, rodent control pune, pest killer near me" />
      </Helmet>

      <section className="information bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-2xl md:max-w-4xl mx-auto mb-8 border border-green-100">
        <div className="flex flex-col items-center mb-4">
          <span role="img" aria-label="Mouse" style={{ fontSize: "3.5rem", lineHeight: 1 }} className="mb-2">🐭</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-green-800 text-center mb-2 tracking-tight leading-tight">
            Best Mouse & Rodent Pest Control Services in Pune
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 text-center font-medium max-w-md">
            Guaranteed Removal | Humane & Safe | Same-Day Service
          </p>
        </div>

        <p className="mb-4 text-base sm:text-lg md:text-xl text-gray-800 text-center">
          Are rats or mice sneaking around your home or office in Pune? You’re not alone! Rodent infestations are rising across Baner, Kharadi, Wakad, Hinjewadi, Hadapsar, Pimpri-Chinchwad, and Viman Nagar. <span className="font-semibold text-green-700">Our expert mouse pest control services in Pune offer fast, humane, and long-lasting solutions.</span>
        </p>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">✅ Why Choose Us for Mouse/Rodent Control in Pune?</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800 font-medium">
          <li>100% Safe &amp; Herbal Rodent Treatment</li>
          <li>Glue Traps, Bait Stations &amp; Rodent Repellents</li>
          <li>Same-Day Mouse Removal Service</li>
          <li>Affordable Pricing for Homes &amp; Businesses</li>
          <li>Trained, Verified &amp; Certified Rodent Control Experts</li>
          <li>AMC (Annual Maintenance Contracts) Available</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📍 Service Areas Covered in Pune</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>Mouse Control in Baner</li>
          <li>Rodent Control in Wakad</li>
          <li>Rat Removal in Kharadi</li>
          <li>Hinjewadi &amp; Hadapsar Rodent Treatment</li>
          <li>PCMC, Pimpri, Chinchwad, and Viman Nagar Coverage</li>
          <li>All major residential &amp; commercial areas in Pune</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🧪 Our 3-Step Rodent Control Process</h2>
        <ol className="list-decimal ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>
            <span className="font-semibold">Site Inspection:</span> Our technician inspects for rodent droppings, nests, gnaw marks, and entry points.
          </li>
          <li>
            <span className="font-semibold">Treatment:</span> We place glue traps, mechanical traps, or tamper-proof bait stations. We also use rodent repellent sprays or gels in high-traffic rodent zones.
          </li>
          <li>
            <span className="font-semibold">Post-Treatment Support:</span> We seal entry points and guide you with do's and don’ts to prevent reinfestation. Follow-up support is available as per your AMC plan.
          </li>
        </ol>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">💬 Common Mouse/Rodent Complaints We Solve</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>Mice or rats inside kitchen cabinets</li>
          <li>Rodent droppings near food or sinks</li>
          <li>Scratching noises from walls or ceilings</li>
          <li>Chewed wires, wood, or paper</li>
          <li>Nesting signs in storage or loft areas</li>
          <li>Health risks from rodent-borne diseases</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">💲 Pricing – Affordable & Transparent</h2>
        <div className="overflow-x-auto mb-3">
          <table className="w-full border text-base sm:text-lg md:text-xl">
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
                <td className="border px-2 py-1">₹699</td>
                <td className="border px-2 py-1">₹1099</td>
                <td className="border px-2 py-1">₹1599</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">2BHK</td>
                <td className="border px-2 py-1">₹799</td>
                <td className="border px-2 py-1">₹1299</td>
                <td className="border px-2 py-1">₹1899</td>
              </tr>
              <tr>
                <td className="border px-2 py-1">3BHK</td>
                <td className="border px-2 py-1">₹899</td>
                <td className="border px-2 py-1">₹1499</td>
                <td className="border px-2 py-1">₹2199</td>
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

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">🕐 When Should You Book?</h2>
        <ul className="list-disc ml-5 mb-3 text-base sm:text-lg text-gray-800">
          <li>You’ve seen mouse droppings or chew marks</li>
          <li>You hear scratching or squeaking at night</li>
          <li>There’s food spillage or gnawed packaging</li>
          <li>After rain or seasonal temperature drops</li>
          <li>You run a restaurant, hotel, or grocery shop</li>
        </ul>

        <h2 className="text-xl sm:text-2xl font-bold text-green-700 mt-4 mb-2">📞 Book Rodent Pest Control in Pune Today!</h2>
        <ul className="ml-2 mb-2 text-base sm:text-lg text-gray-800">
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
            >
              Contact Us
            </Link>
            <a
              href="/contact"
              className="text-blue-700 underline font-semibold hover:text-green-700 transition ml-2 lg:hidden text-base"
              style={{ minWidth: "auto" }}
            >
              Click Here to Book Now
            </a>
          </li>
        </ul>
      </section>

      <div className="max-w-2xl md:max-w-5xl mx-auto p-2 sm:p-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-black mb-4">Important Mouse Control FAQs</h1>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. What are charges for mouse control services in Pune?</h3>
          <p className="text-lg text-gray-700 mt-3">Estimated charges for mouse control services in Pune can be in the range of Rs 1200 to Rs 8200 depending upon the size of the property and level of infestation.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. Why hiring mouse control services in Pune is imperative?</h3>
          <p className="text-lg text-gray-700 mt-3">We at Get Mouse Control are in the niche for several years. Hence, we completely understand the needs of professional mouse control services. We understand well that mice are a nuisance. They are a great threat to health and are noted for spreading diseases. So, it is imperative to hire professional mouse control services in Pune to get rid of life-threatening mice.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. What are estimated charges for mouse inspection in Pune?</h3>
          <p className="text-lg text-gray-700 mt-3">The estimated charges for mouse inspection services in Pune will vary based on the size of the property and the extent of the inspection required. It can range from Rs 500 to Rs 2000.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. How long does mouse treatment last?</h3>
          <p className="text-lg text-gray-700 mt-3">The duration of mouse treatment effectiveness can vary depending on factors such as the type of treatment used, the severity of the infestation, and environmental conditions. Generally, mouse treatments can last anywhere from a few weeks to a few months.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. Is mouse treatment safe for pets and children?</h3>
          <p className="text-lg text-gray-700 mt-3">Most mouse treatments are formulated to be safe for pets and children when applied by trained professionals following recommended guidelines. However, it's essential to discuss any concerns with your mouse control provider and take necessary precautions during and after the treatment.</p>
        </div>
        <div className="faq mb-4">
          <h3 className="text-2xl font-semibold text-green-700">Q. How can I prevent mouse infestation in my home?</h3>
          <p className="text-lg text-gray-700 mt-3">To prevent mouse infestation, you can take measures such as sealing entry points, keeping food stored in airtight containers, maintaining cleanliness, and scheduling regular mouse inspections.</p>
          <hr className=" mt-8 border-t border-b border-gray-300" />
        </div>
        <section>
          <h3 className='text-3xl font-bold text-black mb-6'>Local Mouse Control in Pune Near Me :</h3>
          <div className='grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-2'>
            {locations.map((location) => (
              <ul key={location}>
                <Link
                  onClick={scrollToTopBook}
                  className="text-lg sm:text-base font-semibold text-blue-700"
                  to={`/mousep/${location}`}
                >
                  Mouse Control in {location.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </Link>
              </ul>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};

export default Mouse;
