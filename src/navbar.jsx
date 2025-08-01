import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [menue, setmenue] = useState("");
  function displayHeight() {
    if (menue === "") {
      setmenue("h-[160px]");
    } else {
      setmenue("");
    }
  }

  return (
    <>
      <nav
        className={` flex   items-center flex-wrap   px-3  md:px-40 py-5 text-white bg-[#2c3e50] lg:justify-between`}
      >
        <div className="flex justify-between w-full mb-5 lg:mb-0 lg:w-fit">
          <h1 className=" text-[24px] sm:text-[28px] font-black uppercase mt-2 lg:mt-0">
            Start Framework
          </h1>
          <button className="lg:hidden self-start " onClick={displayHeight}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-13  "
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5"
              />
            </svg>
          </button>
        </div>

        <ul
          className={`flex  flex-col bg-[#2c3e50] gap-4 lg:gap-8 lg:flex-row h-0 ${menue} overflow-hidden transition-all duration-1000 lg:h-fit`}
        >
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "navlink active" : "navlink"
              }
              to="/about"
            >
              about
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "navlink active" : "navlink"
              }
              to="/portofolio"
            >
              portfolio
            </NavLink>
          </li>
          <li>
            <NavLink
              className={({ isActive }) =>
                isActive ? "navlink active " : "navlink"
              }
              to="/contact"
            >
              contact
            </NavLink>
          </li>
        </ul>
      </nav>
    </>
  );
}
