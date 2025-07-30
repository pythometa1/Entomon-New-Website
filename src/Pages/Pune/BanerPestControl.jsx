import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

const BanerPestControl = () => {
  return (
    <div className="py-8 px-4 max-w-4xl mx-auto">
      <Helmet>
        <title>Pest Control Services in Baner, Pune | Termite, Bed Bug, Cockroach Treatment | Entomon</title>
        <meta
          name="description"
          content="Professional pest control services in Baner, Pune. Get rid of termites, bed bugs, cockroaches, rats & more. Licensed experts, affordable rates, 24/7 service. Free inspection & quote. Call 8010281236"
        />
        <meta
          name="keywords"
          content="pest control baner pune, pest control services baner, termite treatment baner, bed bug treatment baner, cockroach control baner, rat control baner, mosquito control baner, pest control company baner, pest control near me baner, best pest control baner"
        />
        <link rel="canonical" href="https://entomonpestsolutions.com/pune/baner" />
      </Helmet>

      <div className="bg-white rounded-lg shadow-lg p-6">
        <h1 className="text-3xl font-bold text-green-800 mb-6">
          Pest Control Services in Baner, Pune
        </h1>
        
        <div className="prose max-w-none">
          <p className="text-lg text-gray-700 mb-6">
            Entomon Pest Solutions provides comprehensive pest control services in Baner, Pune. Our certified technicians are experts in eliminating all types of pests including termites, bed bugs, cockroaches, rats, mosquitoes, and more.
          </p>
          
          <h2 className="text-2xl font-bold text-green-700 mb-4">Our Services in Baner</h2>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            <li><strong>Termite Control:</strong> Complete termite treatment and prevention</li>
            <li><strong>Bed Bug Treatment:</strong> Effective bed bug elimination</li>
            <li><strong>Cockroach Control:</strong> Professional cockroach extermination</li>
            <li><strong>Rat Control:</strong> Safe rodent removal and prevention</li>
            <li><strong>Mosquito Control:</strong> Mosquito treatment and fogging</li>
            <li><strong>Ant Control:</strong> Ant colony elimination</li>
            <li><strong>General Sanitization:</strong> Complete property sanitization</li>
          </ul>
          
          <h2 className="text-2xl font-bold text-green-700 mb-4">Why Choose Us in Baner?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-700">Local Expertise</h3>
              <p className="text-gray-600">We understand the specific pest challenges in Baner area</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-700">Quick Response</h3>
              <p className="text-gray-600">Same-day service available for emergency situations</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-700">Affordable Rates</h3>
              <p className="text-gray-600">Competitive pricing starting from ₹699</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-bold text-green-700">24/7 Support</h3>
              <p className="text-gray-600">Emergency pest control available round the clock</p>
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-green-700 mb-4">Service Areas in Baner</h2>
          <p className="text-gray-700 mb-4">
            We serve all areas of Baner including:
          </p>
          <ul className="list-disc pl-6 mb-6 text-gray-700">
            <li>Baner Road</li>
            <li>Baner Gaon</li>
            <li>Baner Pashan Link Road</li>
            <li>Sus Road</li>
            <li>Balewadi</li>
            <li>Pashan</li>
            <li>Baner Hill</li>
          </ul>
          
          <div className="bg-blue-50 p-6 rounded-lg mb-6">
            <h3 className="text-xl font-bold text-blue-800 mb-3">Get Free Quote for Baner</h3>
            <p className="text-blue-700 mb-4">
              Contact us today for a free inspection and quote for your pest control needs in Baner, Pune.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+918010281236"
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors text-center"
              >
                Call Now: 8010281236
              </a>
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-center"
              >
                Book Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BanerPestControl; 