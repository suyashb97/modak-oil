import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="bg-yellow-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">Modak Oil</h1>

        <nav className="space-x-6">
          <NavLink to="/" className="hover:text-gray-200">Home</NavLink>
          <NavLink to="/products" className="hover:text-gray-200">Products</NavLink>
          <NavLink to="/about" className="hover:text-gray-200">About</NavLink>
          <NavLink to="/contact" className="hover:text-gray-200">Contact</NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;