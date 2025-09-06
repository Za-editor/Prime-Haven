import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaArrowRight,

  FaApple,

  FaGooglePlay,

} from "react-icons/fa";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="px-1 md:px-3 lg:px-5">
      {/* Footer */}
      <div className="bg-gray-100 rounded-4xl px-4 md:px-12 py-8">
        <div className="flex justify-between items-center">
          <div>
            <img src={logo} alt="PrimeHaven Logo" className="w-[100px]" />
          </div>
          <div className="flex flex-row gap-6 items-center">
            <p className="text-brand">Follow Us</p>
            <FaFacebook />
            <FaInstagram />
            <FaTwitter />
            <FaLinkedin />
          </div>
        </div>
        <hr className="border-1 border-gray-200 my-[30px]" />
        <div className=" flex flex-col gap-[50px] md:gap-[70px] md:flex-row">
          <div className="w-full md:w-1/4">
            <p className="text-lg font-semibold mb-3">Subscribe</p>

            <form className="flex items-center border-b border-gray-200  overflow-hidden">
              <input
                type="email"
                placeholder="Your e-mail"
                className=" py-4 w-full outline-none"
              />
              <button
                type="submit"
                className="bg-brand text-white px-4 py-2 flex items-center gap-2 hover:bg-brand/90 transition rounded-full cursor-pointer"
              >
                Send <FaArrowRight />
              </button>
            </form>
            <p className="text-base text-brand mt-6 tracking-wide">
              Subscribe to our newsletter to receive our weekly feed.
            </p>
          </div>
          <div className="w-full md:w-3/4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div>
              <p className="text-lg font-semibold mb-3">Discover</p>
              <ul className="flex flex-col gap-5 text-base text-brand">
                <li>Miami</li>
                <li>New York</li>
                <li>Chicago</li>
                <li>Florida</li>
                <li>Los Angeles</li>
                <li>San Diego</li>
              </ul>
            </div>
            <div>
              <p className="text-lg font-semibold mb-3">Quick Links</p>
              <ul className="flex flex-col gap-5 text-base text-brand">
                <li>About</li>
                <li>Contact</li>
                <li>FAQ's</li>
                <li>Blog</li>
                <li>Pricing Plans</li>
                <li>Privacy Policy</li>
                <li>Terms & Conditions</li>
              </ul>
            </div>
            <div>
              <p className="text-lg font-semibold mb-3">Contact Us</p>
              <ul className="flex flex-col gap-5 text-base text-brand">
                <li>
                  hi@justhome.com <br />
                  (123) 456-7890
                </li>
              </ul>
            </div>
            <div>
              <p className="text-lg font-semibold mb-3">Our Address</p>
              <ul className="flex flex-col gap-5 text-base text-brand">
                <li>
                  99 Fifth Avenue, 3rd Floor <br /> San Francisco, CA 1980
                </li>
              </ul>
            </div>
            <div>
              <p className="text-lg font-semibold mb-3">Get the app</p>
              <div className="flex gap-3 px-1 md:px-7 py-3 bg-brand rounded-2xl text-white items-center w-full mb-4">
                <FaApple className="w-7 h-7" />
                <div className="pl-3 border-l border-gray-400">
                  <p className="text-sm font-light">Download on the</p>
                  <p>AppStore</p>
                </div>
              </div>
              <div className="flex gap-3 px-1 md:px-7 py-3 bg-brand rounded-2xl text-white items-center w-full">
                <FaGooglePlay className="w-7 h-7" />
                <div className="pl-3 border-l border-gray-400">
                  <p className="text-sm font-light">Get it on</p>
                  <p>Google Play</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <hr className="border-1 border-gray-200 my-[30px]" />
        <div className="flex justify-center">
          <p className="text-brand">Copyright © 2025.PrimeHaven</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
