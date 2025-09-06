import React from 'react'
import spotify from "../assets/spotify.png" 
import amazon from '../assets/Amazon.png'
import amd from "../assets/Amd.png"
import cisco from "../assets/Cisco.png"
import dropcam from "../assets/dropcam.png"
import logitech from "../assets/logitech.png"

const TrustedCompanies = () => {
  return (
    <div className='bg-black hidden md:block'>
      <div className="flex flex-col items-center justify center py-[95px] container mx-auto text-white ">
              <p className='mb-[30px]'>Thousands of world’s leading companies trust Space</p>
              <div className='flex justify-around w-full text-white'>
                  <img src={amazon} alt="" />
                  <img src={amd} alt="" />
                  <img src={cisco} alt="" />
                  <img src={dropcam} alt="" />
                  <img src={logitech} alt="" />
                  <img src={spotify} alt="" />
              </div>
      </div>
    </div>
  );
}

export default TrustedCompanies