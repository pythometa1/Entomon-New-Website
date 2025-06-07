import emailjs from "emailjs-com";
import React, { useState } from "react";
import PhoneCall from "../assets/Global/telephone.png";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    telephone: "",
    postcode: "",
    pests: "Select any one...",
    establishmentType: "Residential",
  });
  const [sending, setSending] = useState(false);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const emailServiceID = "service_ycteqon";
  const emailTemplateID = "template_hvcfvys";
  const emailUserID = "8j3Jz543CBJTdv4vp";

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    const emailParams = {
      user_name: formData.name,
      user_tal: formData.telephone,
      user_selectService: formData.pests,
      user_texr: formData.postcode,
      user_establishmentType: formData.establishmentType,
    };

    const emailMessage = `You have received a new service booking from ${formData.name}  (${formData.telephone}). Service type ${formData.telephone} user postcode: ${formData.postcode} user establishmentType: ${formData.establishmentType} The details are as follows:
  
  Name: ${formData.name}
  Phone Number: ${formData.telephone}
  Address: ${formData.postcode}
  Selected Service: ${formData.pests}
  Establishment Type: ${formData.establishmentType}
  
  Thank You.`;

    emailjs
      .send(
        emailServiceID,
        emailTemplateID,
        emailParams,
        emailUserID,
        emailMessage
      )
      .then(() => {
        window.location.href = "/thankYou";
      })
      .catch((error) => {
        console.error("Error sending email:", error);
      })
      .finally(() => {
        setSending(false);
      });
  };

  // Loader
  const Loader = () => (
    <div className="fixed top-0 left-0 w-full h-full flex justify-center items-center bg-gray-800 bg-opacity-50 z-50">
      <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-gray-900"></div>
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-start bg-gradient-to-t from-green-50 via-green-100 to-white pt-2 pb-0">
      <div className="w-full max-w-lg mx-auto px-2 sm:px-4">
        <h2 className="text-base md:text-lg md:text-xl font-semibold text-center mt-4 mb-4 tracking-tight">
          Hire a{" "}
          <span className="bg-red-600 text-white px-2 py-1 rounded">
            Best Pest Control
          </span>{" "}
          Near You in just 2 Min
        </h2>
        <form
          onSubmit={sendEmail}
          className="flex flex-col space-y-3 bg-white rounded-md shadow-md p-3 sm:p-5 border border-gray-200"
        >
          <div className="text-green-700 text-sm sm:text-base font-semibold text-center mb-2">
            Get a{" "}
            <span className="text-white bg-green-600 px-2 py-1 rounded shadow-sm">
              FREE Quotes
            </span>
          </div>
          <div>
            <label className="block font-bold">Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 font-semibold text-black border rounded-md focus:outline-none focus:border-blue-500"
              placeholder="Your Name"
              required
            />
          </div>
          <div>
            <label className="block font-bold">Phone *</label>
            <input
              type="tel"
              name="telephone"
              value={formData.telephone}
              onChange={handleChange}
              className="w-full px-4 py-3 font-semibold border rounded-md focus:outline-none focus:border-blue-500"
              placeholder="Your Phone Number"
              required
            />
          </div>
          <div>
            <label className="block font-bold">Address Details *</label>
            <input
              type="text"
              name="postcode"
              value={formData.postcode}
              onChange={handleChange}
              className="w-full px-4 py-3 font-semibold border rounded-md focus:outline-none focus:border-blue-500"
              placeholder="Enter Your Address"
              required
            />
          </div>
          <div>
            <label className="block font-bold">Pests *</label>
            <select
              name="pests"
              value={formData.pests}
              onChange={handleChange}
              className="w-full px-4 py-3 font-semibold border rounded-md focus:outline-none focus:border-blue-500"
              required
            >
              <option disabled>Select any one...</option>
              <option value="Ant & Crawling Insects">Ant & Crawling Insects</option>
              <option value="Bandicoot Rat">Bandicoot Rat</option>
              <option value="Bed Bug">Bed Bug</option>
              <option value="Bird">Bird</option>
              <option value="Cockroach">Cockroach</option>
              <option value="Disinfection Service">Disinfection Service</option>
              <option value="Mouse">Mouse</option>
              <option value="Mosquito">Mosquito</option>
              <option value="Rat">Rat</option>
              <option value="Termite">Termite</option>
              <option value="Wood Borer">Wood Borer</option>
              <option value="Flea & Fly">Flea & Fly</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-gray-600 font-medium">
              Type of establishment *
            </label>
            <div className="flex items-center">
              <input
                type="radio"
                name="establishmentType"
                value="Residential"
                checked={formData.establishmentType === "Residential"}
                onChange={handleChange}
                className="mr-2"
              />
              <label className="mr-4">Residential</label>
              <input
                type="radio"
                name="establishmentType"
                value="Commercial"
                checked={formData.establishmentType === "Commercial"}
                onChange={handleChange}
                className="mr-2"
              />
              <label>Commercial</label>
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="w-full px-4 py-3 font-bold text-white bg-green-600 rounded-md shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50 transition-all duration-200 ease-in-out"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>
          </div>
          {sending && <Loader />}
        </form>

        {/* Contact Options: Call and WhatsApp */}
        <div className="mt-5 grid grid-cols-2 gap-2">
          <a
            href="tel:+918010281236"
            className="min-w-0 flex items-center justify-center gap-2 border-2 border-red-600 bg-white text-red-600 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 rounded-md transition duration-200 hover:bg-red-50 w-full"
          >
            {/* Call icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5.75A2.75 2.75 0 015.75 3h.5A2.75 2.75 0 019 5.75v.5A2.75 2.75 0 016.25 9h-.5A2.75 2.75 0 013 6.25v-.5zm0 12.5A2.75 2.75 0 015.75 21h.5A2.75 2.75 0 009 18.25v-.5A2.75 2.75 0 016.25 15h-.5A2.75 2.75 0 013 17.75v.5zm12.5-12.5A2.75 2.75 0 0118.25 3h.5A2.75 2.75 0 0121 5.75v.5A2.75 2.75 0 0118.25 9h-.5A2.75 2.75 0 0115 6.25v-.5zm0 12.5A2.75 2.75 0 0118.25 21h.5A2.75 2.75 0 0121 18.25v-.5A2.75 2.75 0 0118.25 15h-.5A2.75 2.75 0 0115 17.75v.5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12a4 4 0 018 0m-4 4v.01" />
            </svg>
            Call Us
          </a>
          <button
            type="button"
            onClick={() => {
              const phoneNumber = "918010281236";
              const url = `https://api.whatsapp.com/send?phone=${phoneNumber}`;
              window.open(url, "_blank");
            }}
            className="min-w-0 flex items-center justify-center gap-2 border-2 border-green-600 bg-white text-green-600 font-semibold text-xs sm:text-sm py-1.5 sm:py-2 rounded-md transition duration-200 hover:bg-green-50 w-full"
          >
            {/* WhatsApp icon SVG */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 3C9.383 3 4 8.383 4 15c0 2.646.844 5.102 2.281 7.133L4.07 28.07a1 1 0 0 0 1.262 1.262l5.938-2.211A12.93 12.93 0 0 0 16 27c6.617 0 12-5.383 12-12S22.617 3 16 3zm0 22c-1.992 0-3.898-.523-5.547-1.516a1 1 0 0 0-.797-.09l-4.07 1.516 1.516-4.07a1 1 0 0 0-.09-.797A9.956 9.956 0 0 1 6 15c0-5.523 4.477-10 10-10s10 4.477 10 10-4.477 10-10 10zm5.406-7.266c-.297-.148-1.758-.867-2.031-.965-.273-.098-.472-.148-.672.148-.195.297-.773.965-.949 1.164-.172.195-.348.219-.645.074-.297-.148-1.254-.463-2.39-1.477-.883-.789-1.48-1.762-1.652-2.059-.172-.297-.018-.457.13-.605.133-.133.297-.348.445-.523.148-.172.195-.297.297-.496.098-.195.049-.367-.025-.516-.074-.148-.672-1.625-.922-2.227-.242-.582-.488-.504-.672-.512l-.574-.01a1.09 1.09 0 0 0-.793.371c-.273.297-1.04 1.016-1.04 2.477 0 1.461 1.065 2.875 1.213 3.074.148.195 2.098 3.203 5.082 4.367.711.307 1.266.49 1.699.629.714.227 1.364.195 1.879.119.573-.086 1.758-.719 2.008-1.414.246-.695.246-1.289.172-1.414-.07-.125-.27-.199-.566-.348z"/>
            </svg>
            WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
