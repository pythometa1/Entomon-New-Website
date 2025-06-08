import React from "react";
import { Helmet } from "react-helmet";
import { useHistory } from "react-router-dom";
import Ant from "../assets/Option/ant.png";
import BedBug from "../assets/Option/bedbug.png";
import Cockroach from "../assets/Option/cockroach.png";
import FleaFly from "../assets/Option/flea.png";
import General from "../assets/Option/general.png";
import Mosquito from "../assets/Option/mosquito.png";
import Mouse from "../assets/Option/mouse.png";
import Termite from "../assets/Option/termite.png";
import BgImage from "../assets/Option/cockroach.png";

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
    <div
      className="py-12 px-2 sm:px-6 lg:px-8 relative"
    >
      <Helmet>
        <title>Professional Pest Control Services Near You | Extermination and Treatment</title>
        <meta
          name="description"
          content="Get effective pest control services near you. We offer bed bug treatment, termite treatment, rodent control, mosquito control, and more. Contact us for affordable and efficient pest solutions."
        />
        <meta
          name="keywords"
          content="pest control, pest control services, pest control near me, termite treatment, bed bug treatment, rodent control, mosquito control, local pest controllers near me, bedbugs exterminator near me, termite prevention treatment near me, carpenter ant specialist near me, certified pest control near me, closest pest control company, insect treatment companies near me, pest control baner, exterminator for skunks near me, bed bug fumigation services near me, organic pest management, mouse exterminator cost near me, pest control professional near me, outdoor exterminators near me, termite pest control in my area, pest exterminator near me, insect control near me, bug service near me, pest management near me, pest and rodent control near me, insect removal near me, exterminator pest control near me, exterminators close to me, pest control close to me, pest control exterminator near me, pest fumigation near me, near me pest control, pest insect control near me, pest control in near me, rodent control pune, pest killer near me"
        />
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
              <span className="text-[green] font-semibold">Services</span>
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
          <div className="flex justify-center space-x-2 mt-4">
  <span className="w-3 h-3 rounded-full bg-[#026237]"></span>
  <span className="w-3 h-3 rounded-full bg-[#FF8725]"></span>
  <span className="w-3 h-3 rounded-full bg-[#ED4848]"></span>
</div>
          <div className="flex justify-center mt-2">
            <span
              className="inline-block px-4 py-2 rounded-lg shadow font-medium text-base sm:text-lg border"
              style={{
                background: "white",
                color: "green",
                borderColor: "goldenrod",
                borderWidth: "1px",
                borderStyle: "solid",
                fontSize: "1.2rem",
                fontWeight: 600,
                fontFamily: "'Roboto', 'Open Sans', Arial, sans-serif",
              }}
            >
              Trusted by 10,000+ Happy Customers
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
                  alt={service.name}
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
      </div>
    </div>
  );
};

export default PestOptionsPage;
