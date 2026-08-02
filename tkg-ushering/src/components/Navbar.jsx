import { NavLink } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="sticky top-0 bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <h1 className="font-bold text-2xl text-yellow-600">
          <NavLink to="/">
            TKG
          </NavLink>
        </h1>

        <div className="flex gap-8 items-center">

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/gallery">
            Gallery
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

          <a
            href="https://wa.me/233501234567?text=Hello%20TKG%20Ushering%20Team.%20I%20want%20to%20register."
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 text-white px-5 py-2 rounded-full flex items-center gap-2"
          >
            <FaWhatsapp />
            Register
          </a>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;