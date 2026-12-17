/* eslint-disable @typescript-eslint/no-unused-vars */
import AdvertisementSection from "./components/Home/AdvertisementSection";
import Hero from "./components/Home/Hero";
import NewsFeed from "./components/Home/NewsFeed";
import Products from "./components/Home/Products";
import VideoSection from "./components/Home/VideoSection";
import WelcomePopup from "./components/Home/WelcomePopup";
import CategoriesSection from "./components/sections/CategoriesSection";
import KnowMoreSection from "./components/sections/KnowMoreSection";
import SajiloSnacksSection from "./components/sections/SajiloSnacksSection";
import StoreLocationSection from "./components/sections/StoreLocationSection";
import TikTokSection from "./components/sections/TikTokSection";
import WhyChooseUs from "./components/sections/WhyChooseUs";


export default function Home() {
  return (
    <>
      <div className="relative ">
        <VideoSection />
        <WelcomePopup />
       <Hero /> 
        <NewsFeed />
        {/* <AdvertisementSection /> */}
        {/* <Products /> */}
         <WhyChooseUs />

        <KnowMoreSection />

       <TikTokSection />

        <SajiloSnacksSection />

        <StoreLocationSection />
     
      </div>
    </>
  );
}
