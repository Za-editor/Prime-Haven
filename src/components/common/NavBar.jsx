import React, { useState } from "react";
import logo from "../../assets/logo.png";
import {
  MdOutlinePhone,
  MdOutlineAccountCircle,
  MdClose,
} from "react-icons/md";
import { HiBars3BottomRight } from "react-icons/hi2";

const NavBar = () => {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const toggleNavBar = () => {
    setNavDrawerOpen((prev) => !prev);
  }


  return (
    <div className=" flex items-center justify-between py-1 px-4 md:px-8 lg:px-15">
      {/*Left - Logo */}
      <div >
        <img src={logo} alt="PrimeHaven Logo" className="w-[100px]" />
      </div>
      <div className="hidden lg:flex justify-between w-full lg:w-3/4 items-center ">
        {/*Nav Links */}
        <div>
          <ul className="flex gap-12 text-xs md:text-base text-brand">
            <li className="cursor-pointer">Home</li>
            <li className="cursor-pointer">Listing</li>
            <li className="cursor-pointer">Members</li>
            <li className="cursor-pointer">Blog</li>
            <li className="cursor-pointer">Pages</li>
            <li className="cursor-pointer">Contact</li>
          </ul>
        </div>
        {/*Right - Contact & Button */}
        <div className="flex gap-4 items-center">
          <p className="flex gap-2 items-center text-base text-brand">
            <MdOutlinePhone />
            <span> +234 812 9190 795</span>
          </p>
          <MdOutlineAccountCircle className="text-brand" />
          <button className="px-4 py-1 bg-gray-100 hover:bg-gray-200 rounded-4xl  text-base text-brand cursor-pointer">
            Add Property
          </button>
        </div>
      </div>
      <button className="lg:hidden cursor-pointer" onClick={toggleNavBar}>
        <HiBars3BottomRight className="h-6 w-6 text-gray-700" />
      </button>

      {/* Mobile Menu - Hidden on larger screens */}
      <div className={`fixed top-0 right-0 w-3/4 h-full bg-gray-600 shadow-lg p-4 transform transition-transform duration-700 z-100 ${navDrawerOpen? "translate-x-0" : "translate-x-full"}`}>
        <button className="absolute top-4 right-4 text-white cursor-pointer" onClick={toggleNavBar}>
          <MdClose />
        </button>
        <div>
          <ul className="flex gap-6 text-sm font-light flex-col pt-8">
            <li className="cursor-pointer text-white hover:text-xl">Home</li>
            <li className="cursor-pointer text-white hover:text-xl">Listing</li>
            <li className="cursor-pointer text-white hover:text-xl">Members</li>
            <li className="cursor-pointer text-white hover:text-xl">Blog</li>
            <li className="cursor-pointer text-white hover:text-xl">Pages</li>
            <li className="cursor-pointer text-white hover:text-xl">Contact</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
