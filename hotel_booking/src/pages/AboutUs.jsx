import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const team = [
  {
    name: "Isabella Chen",
    role: "Chief Executive Officer",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=facearea&w=800&q=90",
  },
  {
    name: "Mateo Rossi",
    role: "Head of Engineering",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=facearea&w=800&q=90",
  },
  {
    name: "Saanvi Patel",
    role: "Lead Product Designer",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=facearea&w=800&q=90",
  },
  {
    name: "Noah Kim",
    role: "Marketing Director",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=facearea&w=800&q=90",
  },
];

const testimonials = [
  {
    name: "Ava Johnson",
    role: "Frequent Guest",
    feedback:
      "I had an amazing experience! The team was professional and very accommodating. Highly recommend!",
    img: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Daniel Lee",
    role: "Travel Blogger",
    feedback:
      "Their hospitality and attention to detail exceeded expectations. Truly a 5-star experience!",
    img: "https://randomuser.me/api/portraits/men/75.jpg",
  },
];

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-[#e0e0e0] px-6 py-12">
      {/* Team Section */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
        Meet Our Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
        {team.map((member, i) => (
          <div
            key={i}
            className="rounded-2xl p-4 bg-[#e0e0e0] shadow-neumorphism text-center"
          >
            <img
              src={member.img}
              alt={member.name}
              className="w-24 h-24 rounded-full mx-auto mb-4 object-cover shadow-inner"
            />
            <h4 className="text-lg font-semibold text-gray-800">
              {member.name}
            </h4>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>

      {/* Testimonials */}
      <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mt-20 mb-10">
        What Our Guests Say
      </h2>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-[#e0e0e0] rounded-xl p-6 shadow-neumorphism flex gap-4 items-start"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-16 h-16 rounded-full object-cover shadow-inner"
            />
            <div>
              <FaQuoteLeft className="text-indigo-400 mb-2 text-lg" />
              <p className="text-gray-700 text-sm mb-3">{t.feedback}</p>
              <h4 className="font-semibold text-gray-800">{t.name}</h4>
              <p className="text-xs text-gray-500">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
