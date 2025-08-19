import React, { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaRegCommentDots,
  FaPaperPlane,
  FaChevronDown,
  FaChevronUp,
  FaQuestionCircle,
} from "react-icons/fa";

const faqs = [
  {
    question: "How can I make a reservation?",
    answer: "Click on 'Explore Destinations' on the home page to start your booking journey.",
  },
  {
    question: "Can I cancel or modify my booking?",
    answer: "Yes, you can modify or cancel your booking under 'My Trips'. Cancellation policies may apply.",
  },
  {
    question: "Is customer support available 24/7?",
    answer: "Yes, we are always available for your travel support needs.",
  },
];

const ContactUs = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFAQ = (index) => setOpenIndex(openIndex === index ? null : index);

  return (
    <div className="min-h-screen bg-[#e0e0e0]">
      {/* MAP BACKGROUND */}
      <div className="relative h-[100vh] overflow-hidden">
        <iframe
          title="Ranchi Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d229014.5861417021!2d85.19679818024404!3d23.34316545467644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e0d3ecab13b9%3A0x8581766a35d819fb!2sRanchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1651134469866!5m2!1sen!2sin"
          className="absolute inset-0 w-full h-full"
          style={{ border: 0 }}
          loading="lazy"
        ></iframe>

        {/* CONTACT OVER MAP */}
        <div className="relative z-10 flex flex-col justify-center items-center h-full bg-black bg-opacity-30 px-4 py-12">
          <div className="max-w-6xl w-full grid md:grid-cols-2 gap-6 bg-[#e0e0e0] p-8 rounded-3xl shadow-neumorphism backdrop-blur-md bg-opacity-90">
            {/* GET IN TOUCH */}
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
                <FaMapMarkerAlt className="text-indigo-500" /> Get in Touch
              </h2>
              <ul className="space-y-4 text-sm text-gray-700">
                <li className="flex items-center gap-3">
                  <FaMapMarkerAlt className="text-indigo-500" />
                  Ranchi, Jharkhand, India
                </li>
                <li className="flex items-center gap-3">
                  <FaPhone className="text-indigo-500" />
                  +91 8709790175
                </li>
                <li className="flex items-center gap-3">
                  <FaEnvelope className="text-indigo-500" />
                  systaiotech@gmail.com
                </li>
              </ul>
            </div>

            {/* SEND MESSAGE FORM */}
            <form className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 flex items-center gap-2 mb-2">
                <FaRegCommentDots className="text-indigo-500" /> Send us a Message
              </h2>
              <div className="relative">
                <FaUser className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full pl-10 pr-4 py-2 rounded-md bg-[#e0e0e0] shadow-inner outline-none"
                  required
                />
              </div>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full pl-10 pr-4 py-2 rounded-md bg-[#e0e0e0] shadow-inner outline-none"
                  required
                />
              </div>
              <div className="relative">
                <FaPhone className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="tel"
                  placeholder="Your Phone"
                  className="w-full pl-10 pr-4 py-2 rounded-md bg-[#e0e0e0] shadow-inner outline-none"
                />
              </div>
              <div className="relative">
                <FaRegCommentDots className="absolute left-3 top-3 text-gray-400" />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="w-full pl-10 pr-4 py-2 rounded-md bg-[#e0e0e0] shadow-inner outline-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-full shadow-md flex items-center justify-center gap-2"
              >
                <FaPaperPlane /> Send
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-5xl mx-auto mt-20 px-6 pb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <FaQuestionCircle className="text-indigo-500" /> FAQs
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-[#e0e0e0] p-4 rounded-lg shadow-inner">
              <button
                className="flex justify-between items-center w-full text-gray-800 font-medium"
                onClick={() => toggleFAQ(index)}
              >
                {faq.question}
                {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              {openIndex === index && (
                <p className="mt-2 text-sm text-gray-600">{faq.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
