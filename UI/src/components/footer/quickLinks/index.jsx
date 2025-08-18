import { Link } from "react-router-dom";
import { QUICKLINKSITEMS } from "./constants";

const QuickLinks = () => {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wide">
        Quick Links
      </h4>
      <ul className="mt-4 space-y-2 text-sm/6">
        {QUICKLINKSITEMS.map((item) => (
          <li key={item.path}>
            <Link to={item.path} className="hover:underline">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default QuickLinks;
