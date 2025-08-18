import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../../../core/contexts/cartContext";

const ShoppingCartIcon = () => {
  const { getCartItemsCount } = useCart();
  const cartItemCount = getCartItemsCount();

  return (
    <NavLink
      to="/cart"
      className={({ isActive }) =>
        `relative cursor-pointer px-3 py-2 transition-colors duration-200 ${
          isActive ? "text-yellow-400" : "hover:text-gray-300"
        }`
      }
    >
      <ShoppingCart />
      {cartItemCount > 0 && (
        <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-white">
          {cartItemCount}
        </span>
      )}
    </NavLink>
  );
};

export default ShoppingCartIcon;
