import React, { useState } from "react";

const Categories = () => {
  const realEstateData = {
    column1: [
      "Real Estate NY",
      "Real Estate Brooklyn",
      "Real Estate Queens",
      "Real Estate The Bronx",
      "Real Estate Staten",
      "Real Estate Jersey",
    ],
    column2: [
      "Real Estate Norwalk",
      "Real Estate Downey",
      "Real Estate Torrance",
      "Real Estate Pomona",
      "Real Estate Glendale",
      "Real Estate Inglewood",
    ],
    column3: [
      "Real Estate Chicago",
      "Real Estate Cook",
      "Real Estate Kane",
      "Real Estate Lake",
      "Real Estate Will",
      "Real Estate DuPage",
    ],
    column4: [
      "Real Estate Miami",
      "Real Estate Calhoun",
      "Real Estate Charlotte",
      "Real Estate Citrus",
      "Real Estate Clay",
      "Real Estate Collier",
    ],
    column5: [
      "Real Estate Columbia",
      "Real Estate DeSoto",
      "Real Estate Dixie",
      "Real Estate Duval",
      "Real Estate Escambia",
      "Real Estate Flagler",
    ],
  };

  const newHomesData = {
    column1: [
      "New Homes NY",
      "New Homes Brooklyn",
      "New Homes Queens",
      "New Homes Bronx",
      "New Homes Staten",
      "New Homes Jersey",
    ],
    column2: [
      "New Homes Norwalk",
      "New Homes Downey",
      "New Homes Torrance",
      "New Homes Pomona",
      "New Homes Glendale",
      "New Homes Inglewood",
    ],
    column3: [
      "New Homes Chicago",
      "New Homes Cook",
      "New Homes Kane",
      "New Homes Lake",
      "New Homes Will",
      "New Homes DuPage",
    ],
    column4: [
      "New Homes Miami",
      "New Homes Calhoun",
      "New Homes Charlotte",
      "New Homes Citrus",
      "New Homes Clay",
      "New Homes Collier",
    ],
    column5: [
      "New Homes Columbia",
      "New Homes DeSoto",
      "New Homes Dixie",
      "New Homes Duval",
      "New Homes Escambia",
      "New Homes Flagler",
    ],
  };

  const popularAreasData = {
    column1: [
      "Popular Area NY",
      "Popular Area Brooklyn",
      "Popular Area Queens",
      "Popular Area Bronx",
      "Popular Area Staten",
      "Popular Area Jersey",
    ],
    column2: [
      "Popular Area Norwalk",
      "Popular Area Downey",
      "Popular Area Torrance",
      "Popular Area Pomona",
      "Popular Area Glendale",
      "Popular Area Inglewood",
    ],
    column3: [
      "Popular Area Chicago",
      "Popular Area Cook",
      "Popular Area Kane",
      "Popular Area Lake",
      "Popular Area Will",
      "Popular Area DuPage",
    ],
    column4: [
      "Popular Area Miami",
      "Popular Area Calhoun",
      "Popular Area Charlotte",
      "Popular Area Citrus",
      "Popular Area Clay",
      "Popular Area Collier",
    ],
    column5: [
      "Popular Area Columbia",
      "Popular Area DeSoto",
      "Popular Area Dixie",
      "Popular Area Duval",
      "Popular Area Escambia",
      "Popular Area Flagler",
    ],
  };

  const popularSearchesData = {
    column1: [
      "Popular Search NY",
      "Popular Search Brooklyn",
      "Popular Search Queens",
      "Popular Search Bronx",
      "Popular Search Staten",
      "Popular Search Jersey",
    ],
    column2: [
      "Popular Search Norwalk",
      "Popular Search Downey",
      "Popular Search Torrance",
      "Popular Search Pomona",
      "Popular Search Glendale",
      "Popular Search Inglewood",
    ],
    column3: [
      "Popular Search Chicago",
      "Popular Search Cook",
      "Popular Search Kane",
      "Popular Search Lake",
      "Popular Search Will",
      "Popular Search DuPage",
    ],
    column4: [
      "Popular Search Miami",
      "Popular Search Calhoun",
      "Popular Search Charlotte",
      "Popular Search Citrus",
      "Popular Search Clay",
      "Popular Search Collier",
    ],
    column5: [
      "Popular Search Columbia",
      "Popular Search DeSoto",
      "Popular Search Dixie",
      "Popular Search Duval",
      "Popular Search Escambia",
      "Popular Search Flagler",
    ],
  };
    const [display, setDisplay] = useState(realEstateData);
    const [current, setCurrent] = useState("Real Estate")

  return (
    <div className="container mx-auto py-[20px] md:py-[75px]">
      {/* Tabs */}
      <div className="flex gap-8  border-b border-gray-200">
        <p
          onClick={() => {
            setDisplay(realEstateData);
            setCurrent("Real Estate");
          }}
          className={`text-sm md:text-[19px] font-medium hover:cursor-pointer py-4 ${
            current === "Real Estate" ? "border-b-2" : null
          }`}
        >
          Real Estates
        </p>
        <p
          onClick={() => {
            setDisplay(newHomesData);
            setCurrent("New Homes");
          }}
          className={`text-sm md:text-[19px] font-medium hover:cursor-pointer py-4 ${
            current === "New Homes" ? "border-b-2" : null
          }`}
        >
          New Homes
        </p>
        <p
          onClick={() => {
            setDisplay(popularAreasData);
            setCurrent("Popular Area");
          }}
          className={`text-sm md:text-[19px] font-medium hover:cursor-pointer py-4 ${
            current === "Popular Area" ? "border-b-2" : null
          }`}
        >
          Popular Area
        </p>
        <p
          onClick={() => {
            setDisplay(popularSearchesData);
            setCurrent("Popular Searches");
          }}
          className={`text-sm md:text-[19px] font-medium hover:cursor-pointer py-4 ${
            current === "Popular Searches" ? "border-b-2" : null
          }`}
        >
          Popular Searches
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 py-6">
        {Object.values(display).map((col, index) => (
          <div key={index} className="space-y-2">
            {col.map((item, i) => (
              <p
                key={i}
                className="text-gray-700 hover:text-brand cursor-pointer leading-[36px]"
              >
                {item}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
