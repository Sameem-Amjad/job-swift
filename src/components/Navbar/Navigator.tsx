'use client';
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navigator() {
  const pathname = usePathname();

  return (
    <>
      <ul className="hidden lg:flex flex-1 space-x-4 justify-center">
        <li>
          <Link href="/" className="hover:underline">
            <p
              className={`${
                pathname === "/" ? "font-bold underline" : "font-medium"
              } text-black`}
            >
              Home
            </p>
          </Link>
        </li>
        <li>
          <Link href="/pricing" className="hover:underline">
            <p
              className={`${
                pathname === "/pricing" ? "font-bold underline" : "font-medium"
              } text-black`}
            >
              Pricing
            </p>
          </Link>
        </li>
        <li>
          <Link href="/terms" className="hover:underline">
            <p
              className={`${
                pathname === "/terms" ? "font-bold underline" : "font-medium"
              } text-black`}
            >
              Terms
            </p>
          </Link>
        </li>
        <li>
          <Link href="/upload-resume" className="hover:underline">
            <p
              className={`${
                pathname === "/upload-resume"
                  ? "font-bold underline"
                  : "font-medium"
              } text-black`}
            >
              Contact
            </p>
          </Link>
        </li>
      </ul>
    </>
  );
}
