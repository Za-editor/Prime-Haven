import React from "react";

import h81 from "../assets/h81.jpg";
import h82 from "../assets/h82.jpg";
import h83 from "../assets/h83.jpg";
import h84 from "../assets/h84.jpg";
import h85 from "../assets/h85.jpg";
const data = [
  {
    id: 1,
    title: "Townhouse",
    img: h81,
    numberOfProperties: 2,
  },
  {
    id: 2,
    title: "Modern Villa",
    img: h82,
    numberOfProperties: 10,
  },
  {
    id: 3,
    title: "Apartment",
    img: h83,
    numberOfProperties: 3,
  },
  {
    id: 4,
    title: "Single Family",
    img: h84,
    numberOfProperties: 5,
  },
  {
    id: 5,
    title: "office",
    img: h85,
    numberOfProperties: 3,
  },
];

const FeaturedCategories = () => {
  return (
    <div className="w-full  flex flex-col justify-center items-center gap-4 container mx-auto my-[100px]">
      <h1 className="text-[40px] font-medium text-brand">
        Featured Categories
      </h1>
      <p className="text-[16px]">Explore from the most popular categories</p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5  h-full gap-2 md:gap-3  lg:gap-10 w-full">
        {data
          ? data.map((each) => (
              <div
                key={each.id}
                className="rounded-3xl  h-80 flex flex-col justify-start p-4 text-brand bg-center bg-no-repeat bg-cover"
                style={{ backgroundImage: `url(${each.img})` }}
              >
                <p className="font-semibold">{each.title}</p>
                <p>{each.numberOfProperties} Properties</p>
              </div>
            ))
          : null}
      </div>
    </div>
  );
};

export default FeaturedCategories;
