import { useState, useEffect } from "react";

export const Navbar = () => {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setActive(true);
      } else {
        setActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="navbar py-7 flex items-center justify-between">
      <div className="logo">
        <h1 className="text-3xl font-bold bg-white text-black p-1 sm:bg-transparent sm:text-white">
          Portfolio
        </h1>
      </div>

      <ul
        className={`menu flex items-center gap-4 sm:gap-6 lg:gap-10 
  sm:static sm:flex-row flex-col sm:opacity-100
  fixed left-1/2 -translate-x-1/2 sm:-translate-x-0  
  bg-white/30 backdrop-blur-md p-4 rounded-br-2xl rounded-bl-2xl 
  sm:bg-transparent sm:backdrop-blur-none sm:p-0 sm:rounded-none
  transition-all duration-300 z-20 w-fit
  ${active ? "top-0 opacity-100" : "-top-10 opacity-0 sm:opacity-100"}`}
      >
        <li>
          <a
            href="#beranda"
            className="sm:text-lg text-base font-medium hover:text-violet-400 transition-colors"
          >
            Beranda
          </a>
        </li>
        <li>
          <a
            href="#tentang"
            className="sm:text-lg text-base font-medium hover:text-violet-400 transition-colors"
          >
            Tentang
          </a>
        </li>
        <li>
          <a
            href="#projek"
            className="sm:text-lg text-base font-medium hover:text-violet-400 transition-colors"
          >
            Projek
          </a>
        </li>
        <li>
          <a
            href="#kontak"
            className="sm:text-lg text-base font-medium hover:text-violet-400 transition-colors"
          >
            Kontak
          </a>
        </li>
      </ul>
    </div>
  );
};
