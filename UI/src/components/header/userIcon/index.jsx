import { NavLink } from "react-router-dom";
import { User } from "lucide-react";

const UserIcon = () => {
  return (
    <NavLink
      to="/sign-in"
      className={({ isActive }) =>
        `cursor-pointer px-3 py-2 transition-colors duration-200 ${
          isActive ? "text-yellow-400" : "hover:text-gray-300"
        }`
      }
    >
      <User />
    </NavLink>
  );
};

export default UserIcon;
