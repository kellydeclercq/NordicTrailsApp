import React from "react";
import { Link, NavLink } from "react-router";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  // styling op basis van de actieve pagina
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const baseClasses = "transition-all active:scale-95 duration-200";
    const activeClasses = "text-emerald-400 border-b-2 border-emerald-400 pb-1";
    const inactiveClasses =
      "text-neutral-400 hover:text-neutral-200 transition-colors hover:bg-white/5 rounded-lg px-2 py-1";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950 backdrop-blur-xl shadow-xl shadow-black/20 flex justify-between items-center px-8 h-20 max-w-full font-['Manrope',sans-serif]">
      <div className="text-2xl font-bold tracking-tighter text-emerald-400">
        <Link to="/">TrailBase</Link>
      </div>

      {/* Navigatie */}
      <div className="hidden md:flex items-center gap-8 tracking-tight font-semibold">
        <NavLink to="/" end className={getNavLinkClass}>
          Explore
        </NavLink>

        <NavLink to="/trails" className={getNavLinkClass}>
          Trails
        </NavLink>

        <NavLink to="/upload" className={getNavLinkClass}>
          Upload Route
        </NavLink>

        <NavLink to="/campingspots" className={getNavLinkClass}>
          Campspots
        </NavLink>

        <NavLink to="/favorites" className={getNavLinkClass}>
          Favorites
        </NavLink>
      </div>

      <div className="flex items-center gap-4">
        <NavLink to="/account" className={getNavLinkClass}>
        <FaUserCircle className="text-3xl"></FaUserCircle>
        </NavLink>
      </div>
    </nav>
  );
};

export default Header;
