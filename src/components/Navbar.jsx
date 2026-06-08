import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>TechHub Admin</h2>

      <div>
        <Link to="/">Dashboard</Link>

        <Link to="/products">
          Products
        </Link>

        <Link to="/products/new">
          Add Product
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;