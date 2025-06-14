import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const RaiseTicket = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [issue, setIssue] = useState("");
  const [loading, setLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState("");

  const form = useRef();

 
  const emailServiceID = "service_ycteqon";
  const emailTemplateID = "template_hvcfvys";
  const emailUserID = "8j3Jz543CBJTdv4vp";


  const sendTicket = (e) => {
    e.preventDefault();
    setLoading(true);
    setFormSuccess(false);
    setFormError("");

    const emailParams = {
      user_name: name,
      user_email: email,
      user_phone: number,
      user_date: serviceDate,
      user_issue: issue,
    };

    emailjs
      .send(emailServiceID, emailTemplateID, emailParams, emailUserID)
      .then(() => {
        setLoading(false);
        setFormSuccess(true);
        setName("");
        setEmail("");
        setNumber("");
        setServiceDate("");
        setIssue("");
        setTimeout(() => setFormSuccess(false), 5000);
      })
      .catch(() => {
        setLoading(false);
        setFormError("Error submitting ticket. Please try again.");
      });
  };

  return (
    <section className="w-full max-w-lg mx-auto bg-white rounded-xl shadow-xl p-4 sm:p-6 border border-red-100 mt-8 mb-12">
      <h2 className="text-xl sm:text-2xl font-bold mb-4 text-red-600 text-center">
        Raise a Service Issue Ticket
      </h2>
      <form ref={form} onSubmit={sendTicket} className="flex flex-col gap-4">
        <input
          type="text"
          name="user_name"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base"
        />
        <input
          type="email"
          name="user_email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base"
        />
        <input
          type="tel"
          name="user_phone"
          placeholder="Phone Number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          pattern="[0-9]{10,}"
          maxLength="15"
          required
          className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base"
        />
        <input
          type="date"
          name="user_date"
          value={serviceDate}
          onChange={(e) => setServiceDate(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base"
        />
        <textarea
          name="user_issue"
          placeholder="Describe your issue..."
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          required
          className="w-full p-2 border border-gray-300 rounded text-sm sm:text-base h-28"
        />

        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded transition-colors duration-200 text-sm sm:text-base ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
        >
          {loading ? "Submitting..." : "Submit Ticket"}
        </button>

        {formSuccess && (
          <p className="text-green-700 text-center mt-2 text-sm font-medium">
            Your ticket has been submitted. We'll contact you soon.
          </p>
        )}
        {formError && (
          <p className="text-red-600 text-center mt-2 text-sm font-medium">
            {formError}
          </p>
        )}
      </form>
    </section>
  );
};

export default RaiseTicket;
