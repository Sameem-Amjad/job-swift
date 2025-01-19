import CareerMatch from "@/components/CareerMatch/CareerMatch";
import FreeTrial from "@/components/FreeTrial/FreeTrial";
import HeroSection from "@/components/HeroSection/HeroSection";
import Reviews from "@/components/Reviews/Reviews";
import Steps from "@/components/Steps/Steps";
import Images from "@/constants/Images";
import { FaArrowDown } from "react-icons/fa6";


export default function Home() {
  return (
    <>
    <div
      className="min-h-screen bg-top bg-no-repeat"
      style={{
        backgroundImage: `url(${Images.landing})`,
        backgroundSize: "cover", 
      }}
    >
      <HeroSection/>
      
      <div className="max-w-screen-lg mx-auto mt-12 flex items-center justify-center">
        <button
          className="py-4 px-3 border-2 rounded-xl border-black text-black hover:bg-gray-400"
        >
          <FaArrowDown/>
        </button>

      </div>

      <Steps/>
      <CareerMatch/>
      <Reviews/>
      <FreeTrial/>
    </div>
    </>
  );
}
