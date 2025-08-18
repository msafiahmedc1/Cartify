import { NavLink } from "react-router-dom";
import { NAVITEMS } from "./constants";

const Navigation = ({ onLinkClick }) => {
  return (
    <>
      {NAVITEMS.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={onLinkClick}
          className={({ isActive }) =>
            `cursor-pointer px-3 py-2 transition-colors duration-200 ${
              isActive ? "text-yellow-400" : "hover:text-gray-300"
            }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </>
  );
};

export default Navigation;
