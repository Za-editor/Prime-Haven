import React from 'react'
import img from "../assets/Discover.png"

const DiscoverSection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1  md:grid-cols-2 py-[20px]  md:py-[75px] ">
      <div className="flex flex-col gap-8 justify-center items-center md:items-start text-brand bg-[#f7f7f7] px-7 lg:px-[87px] rounded-l-[16px] py-5">
        <h1 className="text-[30px] lg:text-[40px] font-medium leading-[52px] text-center md:text-left">
          Discover Our Finest <br />
          Selection
        </h1>
        <p className="text-[14px] lg:text-[16px] leading-[30.4px] text-center md:text-left">
          Pellentesque egestas elementum egestas faucibus sem. Velit nunc
                  egestas ut morbi.  Leo diam diam.
                  </p>
        <button className="px-5 py-3 text-white bg-black hover:bg-gray-700 w-fit rounded-xl cursor-pointer">
          Discover
        </button>
      </div>
      <div className="relative">
        <img src={img} alt="" />
      </div>
    </div>
  );
}

export default DiscoverSection