import {
  IconButton,
  MobileNav,
  Navbar,
} from "@material-tailwind/react";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";
import React, { useEffect, useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Logo from "../assets/Navbar/logo.webp";

const Header = () => {
  const [openNav, setOpenNav] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 960) setOpenNav(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navList = useMemo(
    () => (
      <ul className="flex flex-col gap-4 mb-2 mt-2 lg:mb-0 lg:mt-0 lg:flex-row lg:items-center lg:gap-10 xl:gap-16">
        <Helmet>
          <title>Entomon Pest Solutions</title>
          <meta
            name="description"
            content="Contact us today for a free quote on our professional pest control services. Fast, effective, and affordable pest management for your home or business."
          />
        </Helmet>
        <li>
          <a
            href="tel:+918010281236"
            className="flex items-center text-green-600 font-semibold text-sm sm:text-base hover:text-green-800 transition-all"
          >
            <CallIcon className="mr-2" />
            <span>+91 80102 81236</span>
          </a>
        </li>
        <li>
          <a
            href="mailto:entomon.pestsolution@gmail.com"
            className="flex items-center text-black font-semibold text-sm sm:text-base hover:text-blue-800 transition-all"
          >
            <EmailIcon className="mr-2" />
            <span>entomon.pestsolution@gmail.com</span>
          </a>
        </li>
      </ul>
    ),
    []
  );

  return (
    <Navbar className="sticky top-0 z-50 mx-auto py-2 px-4 sm:px-6 lg:px-8 bg-white backdrop-blur-lg border border-gray-200 shadow-lg overflow-hidden">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={Logo}
            alt="Entomon Pest Solutions"
              width={200}
              height={61}
              loading="eager"
            className="w-[50vw] sm:w-auto lg:w-auto h-auto transition-all duration-200"
            fetchpriority="high"
            decoding="async"
          />
        </Link>





        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navList}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex gap-4 items-center">
          <Link
            to="/contact"
            className="px-4 py-2 bg-green-600 text-white font-semibold hover:bg-green-700 transition-all duration-200 shadow-sm hover:shadow-md text-sm"
          >
            Contact Us
          </Link>
          <Link
            to="/ticket"
            className="px-4 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all duration-200 shadow-sm hover:shadow-md text-sm"
          >
            Raise Ticket
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <IconButton
          variant="text"
          className="ml-auto h-8 w-8 text-inherit lg:hidden"
          ripple={false}
          onClick={() => setOpenNav(!openNav)}
        >
          {openNav ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              className="h-7 w-7 text-gray-700"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7 text-gray-700"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </IconButton>
      </div>

      {/* Mobile Navigation */}
      <MobileNav open={openNav}>
        <div className="px-2 py-4 flex flex-col space-y-4 bg-gray-50 mt-2 max-w-full">
          {navList}
          <Link
            to="/contact"
            className="w-full text-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-200 shadow-sm text-base"
          >
            Contact Us
          </Link>
          <Link
            to="/ticket"
            className="w-full text-center px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-200 shadow-sm text-base"
          >
            Raise Ticket
          </Link>
        </div>
      </MobileNav>
    </Navbar>
  );
};

export default Header;
