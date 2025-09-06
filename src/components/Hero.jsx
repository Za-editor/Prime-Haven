import React, { useEffect, useState } from "react";
import hero from "../assets/HeroImg.jpg";
import Search from "./otherComponent/Search";

const Hero = () => {
  const [counter, setCounter] = useState(
    {
      award: 0,
      happyCustomer: 0,
      propertyReady: 0,
    },
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCounter((prev) => {
        let newValues = { ...prev };

        if (prev.award < 680) newValues.award += 20;
        if (prev.happyCustomer < 8) newValues.happyCustomer += 1; // increase faster
        if (prev.propertyReady < 500) newValues.propertyReady += 20;


          
        return newValues;
      });
    
    }, 100); // adjust speed here

    return () => clearInterval(interval);
  }, []);

    
    return (

      
    <div className="w-full px-1 md:px-3 lg:px-5 h-[90vh]">
      <div
        className="w-full h-full bg-cover bg-center rounded-3xl flex flex-col gap-4 justify-center items-center relative"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <button className="p-4 py-2 border border-white rounded-full text-white hover:text-brand cursor-pointer hover:border-brand">
          LET US GUIDE YOUR HOME
        </button>
        <h1 className="text-[60px] text-white font-medium text-center">
          Enjoy The Finest Homes
        </h1>
        <p className="text-white text-center">
          From as low as $10 per day with limited time offer discounts
        </p>
        <Search />
        <div
          className="absolute bottom-0 right-0 bg-white  rounded-tl-full flex gap-12 px-10 py-6 w-[100%] md:w-fit"
          style={{
           
            clipPath: "polygon(5% 0, 100% 0, 100% 100%, 0% 100%)",
          }}
        >
          <div className="text-center">
            <h2 className="text-2xl font-bold">{counter.award}</h2>
            <p className="text-gray-600 text-sm">Award Winning</p>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{counter.happyCustomer}K+</h2>
            <p className="text-gray-600 text-sm">Happy Customers</p>
          </div>
          <div className="text-center">
            <h2 className="text-2xl font-bold">{counter.propertyReady}+</h2>
            <p className="text-gray-600 text-sm">Property Ready</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
