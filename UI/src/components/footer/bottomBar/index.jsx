import { BOTTOMBARITEMS } from "./constants";

const BottomBar = () => {
  return (
    <div className="border-t border-white/20">
      <div className="mx-auto max-w-7xl px-6 py-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-white/80">
        <p>© {new Date().getFullYear()} Cartify. All rights reserved.</p>
        <div className="flex gap-4">
          {BOTTOMBARITEMS.map((item) => (
            <a key={item.label} className="hover:underline">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomBar;
