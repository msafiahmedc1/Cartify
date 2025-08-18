import { SUPPORTITEMS } from "./constants";

const Support = () => {
  return (
    <div>
      <h4 className="text-sm font-semibold uppercase tracking-wide">Support</h4>
      <ul className="mt-4 space-y-2 text-sm/6">
        {SUPPORTITEMS.map((item) => (
          <li key={item.label}>
            <a className="hover:underline">{item.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Support;
