"use client";

import React, { useEffect, useRef } from "react";
import CareerMatch from "@/components/CareerMatch/CareerMatch";
import FreeTrial from "@/components/FreeTrial/FreeTrial";
import HeroSection from "@/components/HeroSection/HeroSection";
import Reviews from "@/components/Reviews/Reviews";
import Steps from "@/components/Steps/Steps";
import Images from "@/constants/Images";
import { FaArrowDown } from "react-icons/fa6";
import useGetUserDetails from "@/hooks/auth/useGetMyDetails";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Home() {
  const scrollTargetRef = useRef<HTMLDivElement>(null);
  const router = useRouter()
  const token = Cookies.get("token");
  const { refetch } = useGetUserDetails(token || "");

  useEffect(()=>{
    const refetchWrapper = async ()=>{
      if(token){
        await refetch();
        router.push("/upload-resume")
      }
    }
    refetchWrapper();


  },[token, refetch, router])

  const handleScroll = () => {
    if (scrollTargetRef.current) {
      scrollTargetRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div
        className="min-h-screen bg-top bg-no-repeat"
        style={{
          backgroundImage: `url(${Images.landing})`,
          backgroundSize: "cover",
        }}
      >
        <HeroSection />

        <div className="max-w-screen-lg mx-auto mt-12 flex items-center justify-center">
          <button
            onClick={handleScroll}
            className="py-4 px-3 border-2 rounded-xl border-black text-black hover:bg-gray-400"
          >
            <FaArrowDown />
          </button>
        </div>

        <div ref={scrollTargetRef}>
          <Steps />
        </div>
        <CareerMatch />
        <Reviews />
        <FreeTrial />
      </div>
    </>
  );
}
