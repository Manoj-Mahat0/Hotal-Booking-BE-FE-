import React from "react";

const RoomCard = ({ image, name, nights, rating, price, oldPrice, features }) => (
  <div className="bg-[#e0e0e0] rounded-3xl p-4 w-64 flex-shrink-0 mx-2 inline-block align-middle shadow-neumorphism">
    <img
      src={image}
      alt={name}
      className="rounded-xl w-full h-36 object-cover mb-3 shadow-inner"
    />
    <div className="flex justify-between items-center mb-1">
      <h3 className="font-semibold text-lg text-gray-800">{name}</h3>
      <span className="text-yellow-500 font-bold flex items-center">
        <svg width="16" height="16" fill="currentColor" className="mr-1">
          <path d="M8 12.5l-5.09 3.36 1.45-6.19L.36 5.64l6.28-.54L8 0l1.36 5.1 6.28.54-4 4.03 1.45 6.19z"/>
        </svg>
        {rating}
      </span>
    </div>
    <div className="text-gray-600 text-sm mb-2">{nights}</div>
    <ul className="text-xs text-gray-700 mb-3 space-y-1">
      {features.map((f, i) => (
        <li key={i}>• {f}</li>
      ))}
    </ul>
    <div className="flex items-end gap-2">
      {oldPrice && (
        <span className="text-gray-400 line-through text-sm">₹{oldPrice}</span>
      )}
      <span className="text-xl font-bold text-gray-800">₹{price}</span>
      <span className="text-xs text-gray-600">Per Night</span>
    </div>
  </div>
);

export default RoomCard;
