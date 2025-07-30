import { Helmet } from "react-helmet";
import { useHistory } from "react-router-dom";
import Ant from "../assets/Option/ant.webp";
import BedBug from "../assets/Option/bedbug.webp";
import Cockroach from "../assets/Option/cockroach.webp";
import FleaFly from "../assets/Option/flea.webp";
import General from "../assets/Option/general.webp";
import Mosquito from "../assets/Option/mosquito.webp";
import Mouse from "../assets/Option/mouse.webp";
import Termite from "../assets/Option/termite.webp";

const PestOptionsPage = () => {
  let history = useHistory();

  const handleRedirect = (path) => {
    history.push(path);
  };

  const pestServices = [
    { name: "Termite Control", image: Termite, path: "/termite" },
    { name: "Cockroach Control", image: Cockroach, path: "/cockroach" },
    { name: "Mosquito Control", image: Mosquito, path: "/mosquito" },
    { name: "Mouse Control", image: Mouse, path: "/mouse" },
    { name: "Ant Control", image: Ant, path: "/ant" },
    { name: "Bed Bug Control", image: BedBug, path: "/bedbug" },
    { name: "Sanitization", image: General, path: "/sanitization" },
    { name: "Flea & Fly Control", image: FleaFly, path: "/fleafly" }
  ];

  return (
    <div className="py-12 px-2 sm:px-6 lg:px-8 relative">
      <Helmet>
        <title>Best Pest Control Services in Pune | Termite, Bed Bug, Cockroach Treatment | Entomon</title>
        <meta
          name="description"
          content="Professional pest control services in Pune. Get rid of termites, bed bugs, cockroaches, rats & more. Licensed experts, affordable rates starting from ₹699, 24/7 service. Free inspection & quote. Call 8010281236"
        />
        <meta
          name="keywords"
          content="pest control pune, pest control services pune, termite treatment pune, bed bug treatment pune, cockroach control pune, rat control pune, mosquito control pune, pest control company pune, pest control near me pune, best pest control pune, affordable pest control pune, professional pest control pune, pest control services near me pune, termite control pune, bed bug exterminator pune, cockroach exterminator pune, rat exterminator pune, mosquito exterminator pune, pest control baner pune, pest control koregaon park pune, pest control kalyani nagar pune, pest control viman nagar pune, pest control hadapsar pune, pest control hinjewadi pune, pest control pimpri chinchwad, pest control wakad pune, pest control aundh pune, pest control kharadi pune, pest control magarpatta pune"
        />
        <meta property="og:title" content="Best Pest Control Services in Pune | Termite, Bed Bug, Cockroach Treatment | Entomon" />
        <meta property="og:description" content="Professional pest control services in Pune. Get rid of termites, bed bugs, cockroaches, rats & more. Licensed experts, affordable rates starting from ₹699, 24/7 service. Free inspection & quote. Call 8010281236" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://entomonpestsolutions.com/" />
        <link rel="canonical" href="https://entomonpestsolutions.com/" />
      </Helmet>
      
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold mb-4 tracking-tight"
            style={{
              color: "#2D6A4F",
              fontFamily: "'Poppins', 'Montserrat', Arial, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="block">
              <span
                className="bg-[forestgreen] text-white px-3 py-1 rounded"
                style={{
                  display: "inline-block",
                  fontWeight: 700,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
                }}
              >
                Pest Control
              </span>{" "}
              <span className="text-[green] font-semibold">Services in Pune</span>
            </span>
          </h1>
          
          <p
            className="text-lg sm:text-2xl font-semibold mb-4 italic"
            style={{
              color: "#0E0447",
              fontFamily: "'Roboto', 'Open Sans', Arial, sans-serif",
              fontWeight: 501,
              letterSpacing: "0.01em",
            }}
          >
            Safe for Your Home, Family &amp; the Planet{" "}
          </p>
          
          {/* SEO Content Section */}
          <div className="text-left max-w-4xl mx-auto mb-8 p-6 bg-green-50 rounded-lg">
            <h2 className="text-2xl font-bold text-green-800 mb-4">Professional Pest Control Services in Pune</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Entomon Pest Solutions is Pune's leading pest control company, providing comprehensive pest management services across Pune, Maharashtra. Our certified technicians specialize in <strong>termite control</strong>, <strong>bed bug treatment</strong>, <strong>cockroach control</strong>, <strong>rat control</strong>, and <strong>mosquito control</strong> services.
            </p>
            <p className="text-gray-700 mb-4 leading-relaxed">
              We serve all major areas of Pune including <strong>Baner</strong>, <strong>Koregaon Park</strong>, <strong>Kalyani Nagar</strong>, <strong>Viman Nagar</strong>, <strong>Hadapsar</strong>, <strong>Hinjewadi</strong>, <strong>Wakad</strong>, <strong>Aundh</strong>, <strong>Kharadi</strong>, and <strong>Magarpatta</strong>. Our services start from just ₹699 and we offer 24/7 emergency pest control support.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">₹699</div>
                <div className="text-sm text-gray-600">Starting Price</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">24/7</div>
                <div className="text-sm text-gray-600">Emergency Service</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">10,000+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center space-x-2 mt-4">
            <span className="w-3 h-3 rounded-full bg-[#026237]"></span>
            <span className="w-3 h-3 rounded-full bg-[#FF8725]"></span>
            <span className="w-3 h-3 rounded-full bg-[#ED4848]"></span>
          </div>
          
          <div className="flex justify-center mt-2">
            <span className="inline-block px-4 py-2 rounded-lg shadow-md font-semibold text-green-700 text-[1.2rem] sm:text-lg border border-yellow-600 bg-white font-roboto">
              Trusted by 10,000+ Happy Customers in Pune
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-5">
          {pestServices.map((service) => (
            <div
              key={service.name}
              onClick={() => handleRedirect(service.path)}
              className="group flex flex-col items-center bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden p-4 border"
              style={{
                borderColor: "gainsboro",
                fontFamily: "'Roboto', 'Open Sans', Arial, sans-serif",
              }}
            >
              <div
                className="flex items-center justify-center mb-3 w-25 h-25 md:w-30 md:h-32 "
                style={{
                  background: "white",
                  aspectRatio: "1 / 1",
                }}
              >
                <img
                  src={service.image}
                  alt={`${service.name} in Pune`}
                  className="h-20 w-20 md:h-28 md:w-28 object-contain transition-transform duration-300 group-hover:scale-105"
                  style={{ aspectRatio: "1 / 1" }}
                />
              </div>
              <h3
                className="text-base md:text-lg font-bold mt-2 text-center group-hover:text-[#2D6A4F] transition-colors duration-200"
                style={{
                  color: "#0F310B",
                  fontFamily: "'Poppins', 'Montserrat', Arial, sans-serif",
                  fontWeight: 600,
                }}
              >
                {service.name}
              </h3>
            </div>
          ))}
        </div>
        
        {/* Additional SEO Content */}
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-green-800 mb-6">Why Choose Entomon for Pest Control in Pune?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-green-700 mb-2">Licensed & Certified</h3>
              <p className="text-gray-600 text-sm">Our technicians are fully licensed and certified by government authorities</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-green-700 mb-2">Eco-Friendly Solutions</h3>
              <p className="text-gray-600 text-sm">Safe for children, pets, and the environment</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-green-700 mb-2">Affordable Pricing</h3>
              <p className="text-gray-600 text-sm">Competitive rates starting from ₹699 with no hidden charges</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="font-bold text-green-700 mb-2">24/7 Support</h3>
              <p className="text-gray-600 text-sm">Emergency pest control services available round the clock</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PestOptionsPage;
