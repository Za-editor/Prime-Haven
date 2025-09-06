import React from "react";
import img from "../assets/localExpertice.png";
import { MdGroup } from "react-icons/md";

const LocalExpertise = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2  py-[165px] gap-7">
      <div className="relative">
        <img src={img} alt="" />
        <div className="flex gap-2 text-black items-center justify-center w-fit bg-gray-100 rounded px-5 py-2 absolute top-7 left-7">
          <div className="text-white bg-amber-300 w-fit px-2 py-2 rounded-full">
            <MdGroup />
          </div>

          <div>
            <p>Total Clients</p>
            <p className="font-bold">7,000 M</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-8 justify-center items-center md:items-start text-brand">
        <h1 className="text-[40px] font-medium leading-[52px] text-center md:text-left">
          Local expertise <br />
          for luxury homes
        </h1>
        <p className="text-[16px] leading-[30.4px] text-center md:text-left">
          Pellentesque egestas elementum egestas faucibus sem. Velit nunc
          egestas ut morbi. <br /> Leo diam diam nibh eget fermentum massa
          pretium. Mi mauris nulla ac dictum ut <br /> mauris non.
        </p>
        <button className="px-5 py-3 text-white bg-black hover:bg-gray-700 w-fit rounded-xl cursor-pointer">
          Learn More
        </button>
      </div>
    </div>
  );
};

export default LocalExpertise;
