import { useState } from "react";
import { Link, NavLink } from "react-router";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa"; // Hamburger iconen toegevoegd
import logo from "../assets/NordicTrails.png";

const Header = () => {
  // State om bij te houden of het mobiele menu open is
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // menu te openen/sluiten
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // menu te sluiten nadat je op een link klikt op kleiner scherm
  const closeMenu = () => setIsMobileMenuOpen(false);


  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const baseClasses = "transition-all active:scale-95 duration-200";
    const activeClasses = "text-emerald-400 border-b-2 border-emerald-400 pb-1";
    const inactiveClasses =
      "text-neutral-400 hover:text-neutral-200 transition-colors hover:bg-white/5 rounded-lg px-2 py-1";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  // hele breedte pakken van kleiner scherm
  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const baseClasses =
      "block w-full py-3 px-4 rounded-xl transition-all duration-200 font-semibold";
    const activeClasses = "bg-emerald-500/10 text-emerald-400";
    const inactiveClasses =
      "text-neutral-400 hover:bg-slate-800 hover:text-neutral-200";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-950 backdrop-blur-xl shadow-xl shadow-black/20 font-['Manrope',sans-serif]">   
      <div className="flex justify-between items-center px-4 md:px-8 h-20 max-w-full">
        <div className="text-2xl font-bold tracking-tighter text-emerald-400">
          <Link to="/" onClick={closeMenu}>
            <img src={logo} alt="NordicTrails Logo" className="h-20 w-auto" />
          </Link>
        </div>

        {/* Groter scherm*/}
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
          <NavLink
            to="/account"
            className={getNavLinkClass}
            onClick={closeMenu}
          >
            <FaUserCircle className="text-3xl" />
          </NavLink>
         
          <button
            onClick={toggleMenu}
            className="md:hidden text-emerald-400 text-2xl focus:outline-none p-2 rounded-lg hover:bg-slate-800 transition-colors"
          >
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* kleiner scherm */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-slate-900 border-b border-slate-800 shadow-2xl flex flex-col p-4 gap-2">
          <NavLink
            to="/"
            end
            className={getMobileNavLinkClass}
            onClick={closeMenu}
          >
            Explore
          </NavLink>
          <NavLink
            to="/trails"
            className={getMobileNavLinkClass}
            onClick={closeMenu}
          >
            Trails
          </NavLink>
          <NavLink
            to="/upload"
            className={getMobileNavLinkClass}
            onClick={closeMenu}
          >
            Upload Route
          </NavLink>
          <NavLink
            to="/campingspots"
            className={getMobileNavLinkClass}
            onClick={closeMenu}
          >
            Campspots
          </NavLink>
          <NavLink
            to="/favorites"
            className={getMobileNavLinkClass}
            onClick={closeMenu}
          >
            Favorites
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Header;
