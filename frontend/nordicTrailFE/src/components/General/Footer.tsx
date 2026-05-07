import { Link } from "react-router";
import { FaFacebook, FaInstagram, FaTwitter, FaEnvelope } from "react-icons/fa";
import logo from "../../assets/NordicTrails.png";

const Footer = () => {
  const linkClasses =
    "text-neutral-400 hover:text-emerald-400 transition-colors duration-200";

  return (
    <footer className="bg-neutral-950 border-t border-neutral-800 font-['Manrope',sans-serif] pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8">
    
          <div className="flex flex-col gap-4 md:col-span-2 md:pr-12">
            <Link to="/">
              <img
                src={logo}
                alt="NordicTrails Logo"
                className="h-16 w-auto opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Discover the beauty of the outdoors. NordicTrails helps you find,
              save, and share the best hiking routes and off-road camping spots.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">
              Explore
            </h3>
            <ul className="flex flex-col gap-2 text-sm">
              <li>
                <Link to="/trails" className={linkClasses}>
                  All Trails
                </Link>
              </li>
              <li>
                <Link to="/upload" className={linkClasses}>
                  Upload Route
                </Link>
              </li>
              <li>
                <Link to="/saved" className={linkClasses}>
                  Saved Items
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">
              Connect With Us
            </h3>
            <div className="flex gap-4 mb-4">
              <a
                href="#"
                className="text-neutral-400 hover:text-emerald-400 text-xl transition-colors"
              >
                <FaFacebook />
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-emerald-400 text-xl transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-emerald-400 text-xl transition-colors"
              >
                <FaTwitter />
              </a>
            </div>
            <a
              href="mailto:hello@nordictrails.com"
              className="flex items-center gap-2 text-sm text-neutral-400 hover:text-emerald-400 transition-colors"
            >
              <FaEnvelope /> hello@nordictrails.com
            </a>
          </div>
        </div>


        <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} NordicTrails. All rights reserved.</p>
          <p>Built for the modern explorer.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
