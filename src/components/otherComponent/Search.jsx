import React, { useState } from "react";
import { FaFilter } from "react-icons/fa";

const Search = () => {
  const [activeTab, setActiveTab] = useState("All");

  return (
    <div className="hidden lg:flex flex-col justify-center items-center w-full mt-5 ">
      <div className="w-fit flex items-center">
        <p
          onClick={() => setActiveTab("All")}
          className={`px-9 py-5 cursor-pointer rounded-tl-2xl ${
            activeTab === "All" ? "bg-white text-black" : "text-white bg-black"
          }`}
        >
          All
        </p>
        <p
          onClick={() => setActiveTab("Sale")}
          className={`px-9 py-5 cursor-pointer ${
            activeTab === "Sale" ? "bg-white text-black" : "text-white bg-black"
          }`}
        >
          Sale
        </p>
        <p
          onClick={() => setActiveTab("Rent")}
          className={`px-9 py-5 cursor-pointer rounded-tr-2xl ${
            activeTab === "Rent" ? "bg-white text-black" : "text-white bg-black"
          }`}
        >
          Rent
        </p>
      </div>
      <div className="bg-white rounded-4xl w-full md:w-3/4 lg:w-1/2 shadow-lg">
        <form action="" className="flex flex-col md:flex-row w-full">
          <div className="flex flex-col  gap-2 bg-white p-6 rounded-l-4xl w-full">
            <input
              type="text"
              id="keyword"
              name="keyword"
              placeholder="KeyWord"
              className=" py-2   focus:outline-none focus:border-b-1"
            />
            <label htmlFor="keyword">Enter KeyWord</label>
          </div>
          <div className="flex flex-col  gap-2 bg-white p-6 w-full">
            <select name="propertyType" className="w-full  py-2 ">
              <option value="">All Type</option>
              <option value="rent">Rent</option>
              <option value="sale">Sale</option>
              <option value="lease">Lease</option>
            </select>
            <label htmlFor="keyword">Type</label>
          </div>
          <div className="flex  gap-8 bg-white p-6 w-full rounded-r-4xl ">
            <button className="px-7 py-2 border border-gray-300 flex items-center gap-2 rounded-lg">
              <FaFilter /> Filter
            </button>
            <button className="px-7 py-2 text-white bg-black rounded-lg">
             Search
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Search;
