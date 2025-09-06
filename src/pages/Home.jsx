import React from "react";
import Hero from "../components/Hero.jsx";
import FeaturedCategories from "../components/FeaturedCategories.jsx";
import HomesForYou from "../components/HomesForYou.jsx";
import LocalExpertise from "../components/LocalExpertise.jsx";
import TrustedCompanies from "../components/TrustedCompanies.jsx";
import FeaturedProperties from "../components/FeaturedProperties.jsx";
import CustomerReview from "../components/CustomerReview.jsx";
import Team from "../components/Team.jsx";
import DiscoverSection from "../components/DiscoverSection.jsx";
import Categories from "../components/Categories.jsx";

const Home = () => {
  return (
    <div>
      <Hero />

      <FeaturedCategories />

      <HomesForYou />

      <LocalExpertise />

      <TrustedCompanies /> 

      <FeaturedProperties />

      <CustomerReview />

      <Team />

      <DiscoverSection />

      <Categories />
    </div>
  );
};

export default Home;
