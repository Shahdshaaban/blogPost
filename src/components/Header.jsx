import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#F2F0EF]/90 p-5 flex justify-between items-center fixed top-0 w-full backdrop-blur-xl z-50 shadow-lg pt-5  ">
      <div className="flex items-center ml-4 ">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
          stroke="currentColor"
          className="size-6 w-12 h-12 text-[#5060b2]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 0 1-.825-.242m9.345-8.334a2.126 2.126 0 0 0-.476-.095 48.64 48.64 0 0 0-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0 0 11.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
          />
        </svg>

        <a
          href="#"
          className="ml-4 text-3xl font-bold text-gray-700 cursor-pointer"
        >
          my Blog
        </a>
      </div>

      <button
        className="flex items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="h-7 w-7 text-gray-800"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 5.25h16.5M3.75 12h16.5m-16.5 6.75h16.5"
          />
        </svg>
      </button>
      <ul
        className={`absolute z-50 top-full right-10 w-56 bg-[#F2F0EF] shadow-lg rounded-xl p-4 space-y-4
      transition-all duration-300 ease-in-out
      ${
        isOpen
          ? "opacity-100 translate-y-0"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
      >
        <a href="#" className="hover:text-blue-500 cursor-pointer text-xl">
          Home
        </a>
        <li className="hover:text-blue-500 cursor-pointer text-xl mt-4">
          About
        </li>
        <li className="hover:text-blue-500 cursor-pointer text-xl">Reviews</li>
      </ul>
    </div>
  );
}

export default Header;
