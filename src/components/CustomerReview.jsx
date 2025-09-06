import React from "react";
import { FaStar } from "react-icons/fa";
import cs1 from "../assets/customer1.png";
import cs2 from "../assets/customer2.png";
import cs3 from "../assets/customer3.png";
import quote from "../assets/quote.png"


const customers = [
  {
    id: 1,
    name: "Cameron Williamson",
    img: cs1,
    profession: "Designer",
    comment:
      "Searches for multiplexes, property comparisons, and the loan estimator. Works great. Lorem ipsum dolor sit amet, consectetur adipiscing elit,sed do eiusmod tempor incididunt ut labore et dores.",
  },
  {
    id: 2,
    name: "Esther Howard",
    img: cs2,
    profession: "Marketing",
    comment:
      "Searches for multiplexes, property comparisons, and the loan estimator. Works great. Lorem ipsum dolor sit amet, consectetur adipiscing elit,sed do eiusmod tempor incididunt ut labore et dores.",
  },
  {
    id: 3,
    name: "Devon Lane",
    img: cs3,
    profession: "Developer",
    comment:
      "Searches for multiplexes, property comparisons, and the loan estimator. Works great. Lorem ipsum dolor sit amet, consectetur adipiscing elit,sed do eiusmod tempor incididunt ut labore et dores.",
  },
];

const CustomerReview = () => {
  return (
    <div className=" bg-[#f7f7f7]">
      <div className="container mx-auto w-full py-[75px]">
        <div className="flex justify-between mb-[30px]">
          <h1 className="text-[40px] text-brand font-medium">
            What our customers are  <br /> saying about us?
          </h1>
          <div className="flex flex-col md:flex-row gap-5">
            <div className="flex flex-col gap-1">
              <p className="text-[26px] font-medium">10m+</p>
              <p className="text-sm">Happy People</p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-[26px] font-medium">4.88</p>
              <p className="text-sm">Overall rating</p>
              <div className="text-xs text-amber-300 flex gap-1">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-5 px-2 md:px-20 lg:px-0">
          {customers.map((customer) => (
            <div key={customer.id} className="p-[40px] flex flex-col gap-5 bg-white rounded-2xl">
              <div className="flex justify-between">
                <div className="flex gap-5 items-center">
                  <img src={customer.img} alt="" className="rounded-full" />
                  <div>
                    <p className="font-medium text-[16px]">{customer.name}</p>
                    <p className="text-sm">{customer.profession}</p>
                  </div>
                      </div>
                      <img src={quote} alt="" />
                  </div>
                  <div>
                      <p className="leading-[30px]">{ customer.comment}</p>
                  </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CustomerReview;
