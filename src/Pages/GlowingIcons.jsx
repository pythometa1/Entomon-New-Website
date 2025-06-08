import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import "./GlowingIcons.css"; // Import a CSS file for styling

const GlowingIcons = () => {
  return (
    <div className="fixed inset-0 flex flex-col items-end justify-center md:bottom-72 md:top-auto md:right-8 md:inset-auto md:fixed md:flex-col md:items-end md:justify-end z-50 pointer-events-none">
      <div className="flex flex-col space-y-8 mr-4 md:mr-0 mb-0 md:mb-0 pointer-events-auto">
        <a
          href="tel:+918010281236"
          className="glow-icon glow-icon-phone"
        >
          <FontAwesomeIcon
            icon={faPhone}
            className="w-12 h-12 md:w-16 md:h-16"
          />
        </a>
        <a
          href="https://api.whatsapp.com/send?phone=918010281236"
          className="glow-icon glow-icon-whatsapp"
        >
          <FontAwesomeIcon
            icon={faWhatsapp}
            className="w-12 h-12 md:w-16 md:h-16"
          />
        </a>
        <a
          href="mailto:entomon.pestsolution@gmail.com"
          className="glow-icon glow-icon-email"
        >
          <FontAwesomeIcon
            icon={faEnvelope}
            className="w-12 h-12 md:w-16 md:h-16"
          />
        </a>
      </div>
    </div>
  );
};

export default GlowingIcons;
