"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "../Sidebar/Sidebar";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-[#D8D8D866] p-4 lg:px-24 font-poppins border-b-2 border-opacity-25 border-custom-blue z-50">
        <div className="max-w-screen-xl mx-auto flex justify-between items-center">
          <div className="lg:hidden flex items-center">
            <button
              className="text-black focus:outline-none"
              onClick={toggleSidebar}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 5.25h16.5m-16.5 6h16.5m-16.5 6h16.5"
                />
              </svg>
            </button>
          </div>

          <div className="font-semibold ml-4 flex-1 text-black text-xl">
            <Link href="/">Jobswift</Link>
          </div>

          <ul className="hidden lg:flex flex-1 space-x-4 justify-center">
            <li>
              <Link href="/" className="text-black font-medium hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link href="/pricing" className="text-black font-medium hover:underline">
                Pricing
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-black font-medium hover:underline">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/upload-resume" className="text-black font-medium hover:underline">
                Contact
              </Link>
            </li>
          </ul>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <p
              className="text-sm font-medium text-black cursor-pointer hover:underline"
              onClick={() => router.push("/login")}
            >
              Login
            </p>
            <button className="p-2 w-24 text-sm rounded-lg text-white bg-custom-blue">
              Free Trial
            </button>
          </div>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
    </>
  );
};

export default Navbar;
