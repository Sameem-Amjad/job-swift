"use client"
import Link from "next/link";
import { useRouter } from "next/navigation";

const Navbar = () => {
  const router = useRouter()
  return (
    <nav className="fixed top-0 w-full bg-[#D8D8D866] p-4 font-poppins px-24 border-b-2 border-opacity-25 border-custom-blue z-50">
      <div className="max-w-screen-xl mx-auto flex justify-between items-center">

        <div className="flex-1 font-semibold text-black text-xl">
          <Link href="/">Jobswift</Link>
        </div>

        <ul className="flex flex-1 space-x-4">
          <li>
            <Link href="/" className="text-black font-medium hover:underline">
              Home
            </Link>
          </li>
          <li>
            <Link href="/" className="text-black font-medium hover:underline">
              Pricing
            </Link>
          </li>
          <li>
            <Link href="/" className="text-black font-medium hover:underline">
              Terms
            </Link>
          </li>
          <li>
            <Link href="/" className="text-black font-medium hover:underline">
              Contact
            </Link>
          </li>
        </ul>

        <div className="flex-1 flex items-center justify-end space-x-2">
          <p 
            className="text-sm font-medium cursor-pointer hover:underline"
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
  );
};

export default Navbar;
