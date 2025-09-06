import React from 'react'

const Card = (prop) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden p-[11px] hover:cursor-pointer">
      <div
        className="w-full h-80 bg-center bg-no-repeat bg-cover rounded-xl p-3 "
        style={{ backgroundImage: `url(${prop.home.img})` }}
      >
        <div className="flex gap-2">
          <p className="text-sm bg-green-900 w-fit px-2 py-1 text-white rounded-full">
            {prop.home.status}
          </p>
          {prop.home.featured ? (
            <p className="text-sm bg-[#E7C873] w-fit px-2 py-1 text-black rounded-full">
              {prop.home.status}
            </p>
          ) : null}
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold">{prop.home.title}</h3>
          <span className="text-red-500 font-bold">{prop.home.price}</span>
        </div>

        <p className="text-gray-500 text-sm">{prop.home.address}</p>
        <div className="flex justify-between text-gray-600 text-sm mt-3">
          <span>🛏 {prop.home.beds} Beds</span>
          <span className="border-l border-gray-200 pl-5">
            🛁 {prop.home.baths} Baths
          </span>
          <span className="border-l border-gray-200 pl-5">
            📐 {prop.home.size}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Card