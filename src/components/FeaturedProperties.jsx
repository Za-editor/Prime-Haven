import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules"; // ✅ Only Pagination
import "swiper/css";
import "swiper/css/pagination";
import Card from "./otherComponent/Card";
import skyperPool from "../assets/skylerpool.png";
import dillard from "../assets/NorthDillard.png";
import eaton from "../assets/Eatongarth.png";
import niceview from "../assets/niceview.png"

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      status: "FOR SALE",
      featured: null,
      title: skyperPool,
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
      title: "New Apartment Nice",
      address: "4330 Bell Shoals Rd",
      price: "$280,000",
      beds: 4,
      baths: 2,
      size: "400 sqft",
      img: niceview,
    },
    {
      id: 5,
      status: "FOR SALE",
      featured: "FEATURED",
      title: "North Dillard Apartment",
      address: "4330 Bell Shoals Rd",
      price: "$280,000",
      beds: 4,
      baths: 2,
      size: "400 sqft",
      img: dillard,
    },
    {
      id: 6,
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
    {
      id: 7,
      status: "FOR SALE",
      featured: "FEATURED",
      title: "North Dillard Apartment",
      address: "4330 Bell Shoals Rd",
      price: "$280,000",
      beds: 4,
      baths: 2,
      size: "400 sqft",
      img: dillard,
    },
    {
      id: 8,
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
  ];

  return (
    <div className=" px-2">
      <div className="relative container mx-auto py-16">
        {/* Header */}
        <div className="flex flex-col items-center gap-3 mb-10 px-4">
          <h2 className="text-2xl md:text-4xl font-medium text-center text-brand">
            Featured Properties
          </h2>
          <p className="text-brand text-center text-sm md:text-base">
            Lorem ipsum dolor sit amet.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Pagination]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          loop
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12" // 
        >
          {properties.map((home) => (
            <SwiperSlide key={home.id}>
              <Card home={home} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom Pagination Styles */}
      <style>
        {`
          .swiper-pagination {
  position: relative !important; 
  margin-top: 20px;
          }
          .swiper-pagination-bullet {
            width: 10px;
            height: 10px;
            background: transparent;
            border: 2px solid #333;
            opacity: 1;
          }
          .swiper-pagination-bullet-active {
            background: #333;
          }
        `}
      </style>
    </div>
  );
};

export default FeaturedProperties;
