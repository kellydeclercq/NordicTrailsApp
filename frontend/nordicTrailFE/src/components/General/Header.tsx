import { useState } from "react";
import { Link, NavLink } from "react-router";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa"; 
import logo from "../../assets/NordicTrails.png";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  
  //will change styling of navlinks based on active state, also for mobile menu
  
  const getNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const baseClasses = "transition-all active:scale-95 duration-200";
    const activeClasses = "text-emerald-400 border-b-2 border-emerald-400 pb-1";
    const inactiveClasses =
      "text-neutral-400 hover:text-neutral-200 transition-colors hover:bg-white/5 rounded-lg px-2 py-1";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  const getMobileNavLinkClass = ({ isActive }: { isActive: boolean }) => {
    const baseClasses =
      "block w-full py-3 px-4 rounded-xl transition-all duration-200 font-semibold";
    const activeClasses = "bg-emerald-500/10 text-emerald-400";
    const inactiveClasses =
      "text-neutral-400 hover:bg-slate-800 hover:text-neutral-200";
    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (

    <header className="fixed top-4 w-full z-50 px-4 md:px-8 font-['Manrope',sans-serif] pointer-events-none flex justify-center">
      <nav className="pointer-events-auto w-full max-w-7xl bg-neutral-950/85 backdrop-blur-xl shadow-2xl shadow-slate-900/50 rounded-full border border-slate-700/60">
        <div className="flex justify-between items-center px-6 md:px-8 h-16 md:h-20">
          
          <div className="text-2xl font-bold tracking-tighter text-emerald-400">
            <Link to="/" onClick={closeMenu}>
              <img src={logo} alt="NordicTrails Logo" className="h-12 md:h-14 w-auto" />
            </Link>
          </div>

          
          <div className="hidden md:flex items-center gap-8 lg:gap-12 tracking-tight font-semibold">
            <NavLink to="/" end className={getNavLinkClass}>
              Explore
            </NavLink>
            <NavLink to="/trails" className={getNavLinkClass}>
              Trails
            </NavLink>
            <NavLink to="/upload" className={getNavLinkClass}>
              Upload Route
            </NavLink>
            <NavLink to="/saved" className={getNavLinkClass}>
              Saved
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
              className="md:hidden text-emerald-400 text-2xl focus:outline-none p-2 rounded-full hover:bg-slate-800 transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Kleiner scherm: Zwevend menu-kaartje netjes onder de pil */}
        {isMobileMenuOpen && (
          <div className="absolute top-full mt-4 left-0 w-full bg-slate-900/95 backdrop-blur-xl border border-slate-800 shadow-2xl rounded-3xl flex flex-col p-4 gap-2">
            <NavLink to="/" end className={getMobileNavLinkClass} onClick={closeMenu}>
              Explore
            </NavLink>
            <NavLink to="/trails" className={getMobileNavLinkClass} onClick={closeMenu}>
              Trails
            </NavLink>
            <NavLink to="/upload" className={getMobileNavLinkClass} onClick={closeMenu}>
              Upload Route
            </NavLink>
            <NavLink to="/campingspots" className={getMobileNavLinkClass} onClick={closeMenu}>
              Campspots
            </NavLink>
            <NavLink to="/saved" className={getMobileNavLinkClass} onClick={closeMenu}>
              Saved
            </NavLink>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;