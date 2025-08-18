import { useState } from "react";
import { Menu, X } from "lucide-react";
import Navigation from "./navigation";
import ShoppingCartIcon from "./shoppingCartIcon";
import UserIcon from "./userIcon";
import Logo from "../logo";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className="text-white px-6 py-4"
      style={{
        background: "linear-gradient(135deg, #1e3c72, #2a5298)",
      }}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Logo />
        <ul className="hidden md:flex gap-8 items-center font-medium">
          <Navigation />
          <ShoppingCartIcon />
          <UserIcon />
        </ul>
        <div className="md:hidden flex items-center gap-4">
          <ShoppingCartIcon />
          <UserIcon />
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <ul className="md:hidden mt-4 flex flex-col gap-4 font-medium h-screen">
          <Navigation onLinkClick={closeMenu} />
        </ul>
      )}
    </nav>
  );
};

export default Header;
