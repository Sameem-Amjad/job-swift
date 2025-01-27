"use client";

import React, { useRef, useState } from "react";
import { FaLock } from "react-icons/fa";
import DropdownInput from "./DropdownInput";

const ResumeCard: React.FC = () => {
  const [industry, setIndustry] = useState<string>("google");
  const [region, setRegion] = useState<string>("Uk");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleIndustryChange = (value: string) => {
    setIndustry(value);
    console.log("Selected Industry:", value);
  };

  const handleRegionChange = (value: string) => {
    setRegion(value);
    console.log("Selected Region:", value);
  };

  const handleFileUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click(); 
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      console.log("Selected File:", file.name);
    }
  };

  return (
    <div className="p-8 border-2 border-custom-blue bg-white bg-opacity-65 rounded-[50px] w-full">
      <div className="flex flex-col space-y-5 justify-between min-h-[500px] w-full">
        <p className="text-2xl font-semibold">Upload Your Resume</p>
        <div className="lg:w-1/2 w-full bg-gray-100 p-2 rounded-xl">
          <div className="w-full border bg-gray-50 px-16 py-6 flex flex-col items-center justify-center space-y-3 rounded-lg border-green-500 border-dashed">
            <p className="text-sm text-center text-gray-700">
              Drop your resume here or choose a file. PDF & DOCX only. Max 2MB
              file size.
            </p>
            <button
              onClick={handleFileUpload}
              className="p-2 bg-custom-blue rounded-full text-sm hover:scale-95 transition duration-200 text-white w-44"
            >
              Upload Your Resume
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".pdf,.docx"
              style={{ display: "none" }} // Hidden input
            />
            <p className="text-xs text-gray-700 flex w-full items-center justify-center font-semibold space-x-2">
              <FaLock />
              <span> Privacy Guaranteed </span>
            </p>
          </div>
        </div>
        <DropdownInput
          label="Select Industry"
          placeholder="Choose an industry"
          options={["google", "apple", "microsoft"]}
          selectedValue={industry}
          onSelect={handleIndustryChange}
        />
        <DropdownInput
          label="Select Region"
          placeholder="Choose a region"
          options={["Uk", "America", "Europe"]}
          selectedValue={region}
          onSelect={handleRegionChange}
        />
        <button className="p-2 py-4 mt-12 bg-custom-blue rounded-full text-sm hover:bg-opacity-80 transition duration-200 text-white w-full">
          Search
        </button>
      </div>
    </div>
  );
};

export default ResumeCard;
