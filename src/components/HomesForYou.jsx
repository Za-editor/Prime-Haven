import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import Card from "./otherComponent/Card";
import skyperPool from "../assets/skylerpool.png"
import dillard from "../assets/NorthDillard.png"
import eaton from "../assets/Eatongarth.png"

const properties = [
  {
    id: 1,
    status: "FOR SALE",
    featured: null,
    title: "Skyper Pool Apartment",
    address: "7722 18th Ave, Brooklyn",
    price: "$180,000",
    beds: 4,
    baths: 2,
    size: "450 sqft",
    img: skyperPool,
  },
  {
    id: 2,
    status: "FOR RENT",
    featured: null,
    title: "North Dillard Apartment",
    address: "4330 Bell Shoals Rd",
    price: "$280,000",
    beds: 4,
    baths: 2,
    size: "400 sqft",
    img: dillard,
  },
  {
    id: 3,
    status: "FOR SALE",
    featured: "FEATURED",
    title: "Eaton Garth Penthouse",
    address: "7722 18th Ave, Brooklyn",
    price: "$180,000",
    beds: 4,
    baths: 2,
    size: "450 sqft",
    img: eaton,
  },
  {
    id: 4,
    status: "FOR SALE",
    featured: null,
    title: "North Dillard Apartment",
    address: "4330 Bell Shoals Rd",
    price: "$280,000",
    beds: 4,
    baths: 2,
    size: "400 sqft",
    img: dillard,
  },
];

const HomesForYou = () => {
  return (
    <div className="bg-[#f9f9f9] px-2">
      <div className="relative container mx-auto py-16">

        <div className="flex flex-col items-center gap-3 mb-10 px-4">
          <h2 className="text-2xl md:text-4xl font-medium text-center text-brand">
            Homes For You
          </h2>
          <p className="text-brand text-center text-sm md:text-base">
            Based on your view history
          </p>
        </div>

  
        <Swiper
          modules={[Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }}
          loop
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {properties.map((home) => (
            <SwiperSlide key={home.id}>
              <Card home={home} />
            </SwiperSlide>
          ))}
        </Swiper>


        <div className="custom-prev absolute left-2 md:left-6 top-1/2 -translate-y-1/2 bg-white shadow-md text-gray-600 p-3 rounded-full cursor-pointer z-10">
          <FaArrowLeft />
        </div>
        <div className="custom-next absolute right-2 md:right-6 top-1/2 -translate-y-1/2 bg-white shadow-md text-gray-600 p-3 rounded-full cursor-pointer z-10">
          <FaArrowRight />
        </div>
      </div>
    </div>
  );
};

export default HomesForYou;
