import { Link } from "react-router-dom";
import AddCart from "./AddCart";

const Header = () => {
  return (
    <header>
      <div className="logo">MyShop</div>

      <nav>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/">Shop</Link></li>
          <li><Link to="/">About</Link></li>
          <li><Link to="/">Contact</Link></li>
        </ul>
      </nav>

      <AddCart />
    </header>
  );
};

export default Header;