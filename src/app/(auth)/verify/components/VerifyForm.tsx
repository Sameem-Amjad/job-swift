"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa6";


const VerifyForm = () => {
  const router = useRouter();
  const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

  const handleChange = (index: number, value: string) => {

    if (!/^\d*$/.test(value)) return;

    if (value.length > 1) return; 
    const updatedOtp = [...otp];
    updatedOtp[index] = value;
    setOtp(updatedOtp);

    const nextInput = document.getElementById(`otp-${index + 1}`);
    if (nextInput && value) nextInput.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && otp[index] === "") {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/")
    console.log("Form Submitted", otp.join(""));
  };

  return (
    <div className="w-96 font-poppins p-2">
      <div className="flex flex-col space-y-2 w-full text-black mb-6">
        <p className="text-2xl font-semibold">Check your mail box</p>
        <p className="font-normal">Verify codes delivered to your inbox.</p>
      </div>

      <div className="border mb-6 border-gray-400 w-full"></div>

      <div className="flex flex-col text-black space-y-2">
        <p className="text-sm font-light">We sent verification codes to</p>
        <p className="text-sm font-medium">{"olivia@proadvisor.com"}</p>
      </div>
      <form
        className="bg-transparent w-full mt-4 max-w-md z-10"
        onSubmit={handleSubmit}
      >
        <div className="flex justify-between mt-6 mb-10">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength={1}
              className="w-14 h-14 text-center text-2xl text-white bg-[#4A4A4A] font-semibold border rounded-full focus:outline-none focus:ring focus:ring-blue-300"
              value={digit}
              onChange={(e) => handleChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              inputMode="numeric"
            />
          ))}
        </div>
        <button
          type="submit"
          className="w-full mb-4 py-4 bg-[#0575E6] text-white rounded-full hover:scale-95 transition duration-200"
        >
          Continue
        </button>
        <div className="flex items-center space-x-1 justify-center">
          <p className="text-sm font-light text-black">Didn’t receive the email?</p>
          <p className="text-sm font-medium text-[#0000F6] cursor-pointer hover:underline">
            Click to resend
          </p>
        </div>
      </form>

      <div 
      
      onClick={() => router.push("/login")}
      className="flex items-center mt-4 text-black transition duration-200 hover:scale-105 cursor-pointer justify-center space-x-4 w-full">
          <FaArrowLeft/>
          <p 
          className="text-sm font-medium"
          >
            Back to Login
          </p>
      </div>
    </div>
  );
};

export default VerifyForm;
