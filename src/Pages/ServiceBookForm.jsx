import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const ServiceBookForm = () => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");
  const form = useRef();

  const emailServiceID = "service_ycteqon";
  const emailTemplateID = "template_hvcfvys";
  const emailUserID = "8j3Jz543CBJTdv4vp";


  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setFormError("");
    setFormSuccess(false);
    const emailParams = {
      user_name: name,
      user_tal: number,
      user_selectService: selectedService,
      user_texr: address,
    };
    emailjs
      .send(emailServiceID, emailTemplateID, emailParams, emailUserID)
      .then(() => {
        setLoading(false);
        setFormSuccess(true);
        setName("");
        setNumber("");
        setSelectedService("");
        setAddress("");
        setTimeout(() => setFormSuccess(false), 4000);
      })
      .catch(() => {
        setLoading(false);
        setFormError("Error sending email. Please try again.");
      });
  };

  return (
    <section className="w-full max-w-lg mx-auto bg-white rounded-xl shadow-xl p-4 sm:p-6 border border-green-100 mb-8">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-green-700 text-center">Get FREE Quote</h2>
      <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
        <div>
          <label htmlFor="user_name" className="block mb-1 font-medium text-gray-700">Your Name</label>
          <input
            id="user_name"
            name="user_name"
            required
            type="text"
            className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="user_tal" className="block mb-1 font-medium text-gray-700">Phone Number</label>
          <input
            id="user_tal"
            name="user_tal"
            required
            type="tel"
            className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="Enter your phone number"
            autoComplete="tel"
            pattern="[0-9]{10,}"
            maxLength={15}
          />
        </div>
        <div>
          <label htmlFor="user_selectService" className="block mb-1 font-medium text-gray-700">Select Service</label>
          <select
            id="user_selectService"
            name="user_selectService"
            required
            className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
          >
            <option value="">Select Service</option>
            <option value="Termite">Termite</option>
            <option value="Bed Bug">Bed Bug</option>
            <option value="Cockroach">Cockroach</option>
            <option value="Mosquito">Mosquito</option>
            <option value="Ant">Ant</option>
            <option value="Wood Borer">Wood Borer</option>
            <option value="General">General</option>
            <option value="Flea & Fly">Flea & Fly</option>
          </select>
        </div>
        <div>
          <label htmlFor="user_texr" className="block mb-1 font-medium text-gray-700">Address</label>
          <input
            id="user_texr"
            name="user_texr"
            required
            type="text"
            className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your address"
            autoComplete="street-address"
          />
        </div>
        <button
          type="submit"
          className={`w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition-colors duration-200 text-sm sm:text-base ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
          disabled={loading}
          aria-label="Submit Service Booking Form"
        >
          {loading ? "Submitting..." : "Get Quote"}
        </button>
        {formSuccess && (
          <div className="text-green-700 text-center font-medium mt-2 text-sm" role="status">Thank you! Request submitted.</div>
        )}
        {formError && (
          <div className="text-red-600 text-center font-medium mt-2 text-sm" role="alert">{formError}</div>
        )}
      </form>
    </section>
  );
};

export default ServiceBookForm;