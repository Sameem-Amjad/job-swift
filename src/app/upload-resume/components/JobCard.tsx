"use client";

import Images from "@/constants/Images";
import Image from "next/image";
import React, { useState } from "react";
import Rating from "./Rating";
import { MdOutlineBookmarkBorder, MdOutlineBookmark } from "react-icons/md";
import { HiBadgeCheck } from "react-icons/hi";

interface JobCardProps {
  title: string,
  description: string,
  tags: string[],
  saved: boolean,
  applied: boolean
}

const JobCard: React.FC<JobCardProps> = ({
  title,
  description,
  tags,
  saved = false,
  applied = false
}) => {
  const [isSaved, setIsSaved] = useState(saved); 

  const toggleBookmark = () => {
    setIsSaved((prev) => !prev);
  };

  return (
    <div className="flex flex-col space-y-4 text-black w-full p-2 lg:p-4 lg:py-6 rounded-xl bg-opacity-60 border-2 border-gray-300 bg-gray-50">
      <div className="flex justify-between">
        <div className="flex items-center space-x-2">
          <Image
            src={Images.jobsticker}
            alt="jobsticker"
            width={40}
            height={40}
            className="object-contain w:w-5 lg:w-16"
          />
          <div className="flex flex-col space-y-[4px] w-2/3">
            <p className="text-xs lg:text-xl font-semibold">{title}</p>
            <p className="text-[8px] lg:text-xs text-gray-600 line-clamp-2">{description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 justify-end">
            {applied && <div className="lg:p-2 p-1 lg:w-24 items-center rounded-full flex border lg:border-2 justify-center space-x-0 lg:space-x-1 border-green-400 text-green-400">
                <HiBadgeCheck className="p-1 lg:p-0"/>
                <p className="lg:text-xs font-semibold text-[6px]">Applied</p>
            </div>}
          {isSaved ? (
            <MdOutlineBookmark
              size={25}
              className="cursor-pointer hover:scale-105 transition duration-200"
              onClick={toggleBookmark}
            />
          ) : (
            <MdOutlineBookmarkBorder
              size={25}
              className="cursor-pointer hover:scale-105 transition duration-200"
              onClick={toggleBookmark}
            />
          )}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col space-y-3">
          <div className="flex items-center space-x-2">
            {tags.map((e, i) => (
              <p
                key={i}
                className="px-2 py-1 rounded lg:text-[10px] text-[6px] font-medium bg-gray-100 text-gray-600"
              >
                {e}
              </p>
            ))}
          </div>
          <div className="flex flex-col space-y-1 lg:space-y-0 lg:flex-row lg:items-center lg:space-x-6">
            <Rating rating={5} maxStars={5} />
            
            <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                <Image
                    src={Images.bluetick}
                    alt="tick"
                    width={5}
                    height={5}
                    className="object-contain w-3"
                />
                <p className="lg:text-xs text-[6px] text-gray-400">Project Verified</p>
                </div>
                <p className="lg:text-xs text-[6px] font-medium">
                    Proposals: <span className="text-gray-400 ml-1">10 to 15</span>
                </p>
          </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
            <button className="border w-16 lg:border-2 lg:text-sm text-[8px] border-custom-blue rounded-full lg:w-32 hover:scale-95 transition duration-200 text-custom-blue font-medium p-1 lg:py-2 lg:px-4">
                View Job
            </button>
            <button
                className="lg:px-4 lg:py-2 p-1 bg-custom-blue rounded-full lg:text-sm text-[8px] hover:scale-95 transition duration-200 text-white lg:w-32 w-16"
            >
                Auto Apply
            </button>

        </div>
      </div>
    </div>
  );
};

export default JobCard;
