"use client";

import { useState } from "react";
import ContactInput from "./ContactInput";
import { FaArrowRight } from "react-icons/fa6";

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Submitted: ", formData);
  };

  return (
    <div className="w-full  text-black font-poppins p-2 mt-10">
      <form
        className="bg-transparent min-w-screen-lg mt-4 max-w-md z-10"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col space-y-6 lg:flex-row lg:space-x-4 lg:space-y-0 justify-between w-full">
          <ContactInput
            label="Your Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            
          />
          <ContactInput
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            type="email"

          />
          <ContactInput
            label="Phone Number"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            type="tel"
          />
          
        </div>    
      </form>
      <div className="flex mt-12 items-center w-full">
        <ContactInput
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            widthFull
          />

      </div>
      
      <button
            className="px-4 py-6 mt-8 bg-custom-blue flex rounded-full text-white hover:scale-95 transition duration-200"
            > 
            Leave us a message <span className="ml-4"><FaArrowRight size={25}/></span>
            </button>

    </div>
  );
};

export default ContactForm;
