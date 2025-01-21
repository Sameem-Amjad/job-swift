"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Sidebar from "../Sidebar/Sidebar";
import Image from "next/image";
import Images from "@/constants/Images";
import { IoPersonOutline } from "react-icons/io5";
import { MdOutlineBookmarkBorder } from "react-icons/md";
import { IoBriefcaseOutline } from "react-icons/io5";
import { TbLogout } from "react-icons/tb";



const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const checkLoggedIn = () => {
    if (
      pathname.includes("/upload-resume") ||
      pathname.includes("/saved") ||
      pathname.includes("/history") ||
      pathname.includes("/profile")
    ) {
      setLoggedIn(true);
    } else {
      setLoggedIn(false);
    }
  };

  useEffect(() => {
    checkLoggedIn();
  }, [pathname]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const togglePopup = () => {
    setIsPopupOpen(!isPopupOpen);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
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
            <Link href="/">Careerseal</Link>
          </div>

          <ul className="hidden lg:flex flex-1 space-x-4 justify-center">
            <li>
              <Link href="/" className="text-black font-medium hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className="text-black font-medium hover:underline"
              >
                Pricing
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="text-black font-medium hover:underline"
              >
                Terms
              </Link>
            </li>
            <li>
              <Link
                href="/upload-resume"
                className="text-black font-medium hover:underline"
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="flex flex-1 items-center justify-end space-x-2">
            {loggedIn ? (
              <>
                <div className="relative">
                  <Image
                    src={Images.avatarcover}
                    alt="avatar"
                    width={16}
                    height={16}
                    onClick={togglePopup}
                    className="w-8 rounded-full object-contain cursor-pointer hover:scale-95 transition duration-200"
                  />
                  {isPopupOpen && (
                    <div
                      className="absolute right-0 mt-2 text-sm w-56 text-black bg-white border rounded-lg shadow-lg z-50"
                      onMouseLeave={closePopup}
                    >
                      <ul className="py-2">
                        <li
                          className="px-4 py-2 flex items-center hover:bg-gray-100 cursor-pointer"
                          onClick={() => router.push("/profile")}
                        >
                          <IoPersonOutline/> <span className="ml-2">Profile</span>
                        </li>
                        <li
                          className="px-4 py-2 flex items-center hover:bg-gray-100 cursor-pointer"
                          onClick={() => router.push("/saved")}
                        >
                          <MdOutlineBookmarkBorder/> <span className="ml-2">Saved</span>
                        </li>
                        <li
                          className="px-4 py-2 flex items-center hover:bg-gray-100 cursor-pointer"
                          onClick={() => router.push("/history")}
                        >
                          <IoBriefcaseOutline/> <span className="ml-2">Application history</span>
                        </li>
                        <li
                          className="px-4 py-2 flex items-center hover:bg-gray-100 cursor-pointer"
                          onClick={() => router.push("/login")}
                        >
                          <TbLogout/> <span className="ml-2">Logout</span>
                        </li>
                        
                      </ul>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <p
                  className="text-sm font-medium text-black cursor-pointer hover:underline"
                  onClick={() => router.push("/login")}
                >
                  Login
                </p>
                <button className="p-2 w-24 text-sm rounded-lg text-white bg-custom-blue">
                  Free Trial
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
    </>
  );
};

export default Navbar;
