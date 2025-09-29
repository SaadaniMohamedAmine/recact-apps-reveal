import React, { type JSX } from "react";
import { useNavigate } from "react-router";
import Hero from "../../components/Hero";
import FeaturedProducts from "./FeaturedProducts";
import RecommendedProducts from "./RecommendedProducts";

const index = (): JSX.Element => {
  const navigate = useNavigate();
  const handleNavigateToShopPage = () => navigate("/shop");
  return (
    <div className="px-40">
      <Hero
        title="See everything with Clarity"
        text="Buying eyewear should leave you happy and good-looking, with money in your pocket. Glasses, sunglasses, and contacts—we’ve got your eyes covered."
        buttonText="Shop Now"
        handleAction={handleNavigateToShopPage}
        imageUrl="https://salinaka-ecommerce.web.app/images/banner-girl.789f1fa6f451ad26c5039fcbc049ace7.png"
      />
      <FeaturedProducts />
      <RecommendedProducts />
    </div>
  );
};

export default index;
