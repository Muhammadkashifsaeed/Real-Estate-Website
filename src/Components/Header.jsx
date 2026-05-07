import React, { useState } from 'react';
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { navItems } from "../Constant/Data";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="w-full py-4 lg:py-5 border border-grey-15 bg-grey-10">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <a href="#">
          <img src="/images/logo.png" alt="logo" width={114} height={34} />
        </a>

        {/* mobile menu - nav */}
        <nav className={`navbar ${isOpen ? "active" : ""}`}>
          {/* close btn */}
          <button className="absolute top-10 right-10 ring-grey-30" onClick={handleClick}>
            <RiCloseLine size={30} />
          </button>
          {/* list */}
          <ul className="text-center space-y-3.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href} className="text-lg hover:text-white transition-colors">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {/* contact btn */}
          <button className="primary-btn mt-10">Contact us</button>
        </nav>

        {/* menu btn (mobile) */}
        <button className="lg:hidden" onClick={handleClick}>
          <RiMenuLine size={30} />
        </button>

        {/* desktop menu */}
        <ul className="max-lg:hidden flex items-center gap-10">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} className="hover:text-white transition-colors text-lg">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* desktop contact btn */}
        <button className="max-lg:hidden primary-btn">Contact us</button>
      </div>
    </header>
  );
};

export default Header;