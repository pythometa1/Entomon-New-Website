import {
  faFacebook,
  faInstagram,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import HomeIcon from "@mui/icons-material/Home";
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom/cjs/react-router-dom.min";
import Payment from "../assets/Footer/payment.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 600,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-br from-green-50 via-green-100 to-white text-green-900 pt-10 pb-4 px-3 md:px-8 shadow-2xl font-sans border-t border-green-200">
      {/* Removed rounded-t-3xl for a square header */}
      <Helmet>
        <title>Contact Us for Professional Pest Control Services | Get a Free Quote</title>
        <meta name="description" content="Contact us today for a free quote on our professional pest control services. Our experts are ready to assist with bed bug treatment, termite control, rodent removal, and more. Reach out to us now for affordable pest solutions." />
      </Helmet>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-8 border-b border-green-200">
        {/* Company Info */}
        <div>
          <h1 className="text-2xl font-extrabold mb-2 font-serif text-green-800 tracking-tight">
            Entomon Pest Solution Pvt Ltd.
          </h1>
          <p className="text-sm leading-relaxed text-green-700 mb-4">
            Top-quality pest control for homes & businesses. Experienced, certified, and always reliable.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="https://www.facebook.com/profile.php?id=61559519045004" target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-green-600 transition">
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
            <a href="https://www.youtube.com/@EntomonPestSolutions/featured" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-green-600 transition">
              <FontAwesomeIcon icon={faYoutube} size="lg" />
            </a>
            <a href="https://www.instagram.com/entomon_pest_solutions" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-green-600 transition">
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </a>
          </div>
        </div>
        {/* Products */}
        <div>
          <h2 className="text-lg font-bold mb-3 text-green-700">Treatments</h2>
          <ul className="space-y-2">
            <li onClick={scrollToTop}>
              <Link to="/ant" className="hover:text-green-600 transition">Ant</Link>
            </li>
            <li onClick={scrollToTop}>
              <Link to="/bedbug" className="hover:text-green-600 transition">BedBug</Link>
            </li>
            <li onClick={scrollToTop}>
              <Link to="/cockroach" className="hover:text-green-600 transition">Cockroach</Link>
            </li>
            <li onClick={scrollToTop}>
              <Link to="/mosquito" className="hover:text-green-600 transition">Mosquito</Link>
            </li>
          </ul>
        </div>
        {/* Useful Links */}
        <div>
          <h2 className="text-lg font-bold mb-3 text-green-700">Quick Links</h2>
          <ul className="space-y-2">
            <li onClick={scrollToTop}>
              <Link to="/contact" className="hover:text-green-600 transition">Contact Us</Link>
            </li>
            <li>
              <a href="https://www.google.com/search?q=Entomon+Pest+Solution+Pune+reviews" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition">
                Google Reviews
              </a>
            </li>
            <li>
              <Link to="/faq" className="hover:text-green-600 transition">FAQ</Link>
            </li>
          </ul>
        </div>
        {/* Contact */}
        <div>
          <h2 className="text-lg font-bold mb-3 text-green-700">Contact</h2>
          <address className="not-italic text-green-700 text-sm space-y-2">
            <div className="flex items-center gap-2">
              <HomeIcon fontSize="small" />
              <span>Naryan Peth, Bhatacha bol, Pune, 411030</span>
            </div>
            <div className="flex items-center gap-2">
              <EmailIcon fontSize="small" />
              <a href="mailto:entomon.pestsolution@gmail.com" className="hover:text-green-600 transition">
                entomon.pestsolution@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <CallIcon fontSize="small" />
              <a href="tel:+918010281236" className="hover:text-green-600 transition">
                +91 8010281236
              </a>
            </div>
          </address>
          <img
            src={Payment}
            alt="Payment Methods"
            className="mt-6 rounded-lg shadow-md"
            style={{ maxWidth: "120px" }}
          />
        </div>
      </div>
      <div className="text-center mt-6 text-green-600 text-xs tracking-wide">
        © {new Date().getFullYear()} <span className="font-bold text-green-800">Entomon Pest Solution Pvt Ltd.</span> | Designed by <span className="font-semibold text-green-700">Shubham Yeljale</span>
      </div>
    </footer>
  );
};

export default Footer;
