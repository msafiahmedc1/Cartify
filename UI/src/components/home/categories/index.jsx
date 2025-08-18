import { CATEGORIESITEMS } from "./constants";

const Categories = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-[linear-gradient(135deg,#1e3c72,#2a5298)]">
            Shop by Category
          </h2>
          <p className="mt-3 text-gray-600 max-w-xl mx-auto">
            Discover our wide range of premium products
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIESITEMS.map((item, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-[#2a5298] to-[#1e3c72] hover:from-[#1e3c72] hover:to-[#2a5298] rounded-xl p-6 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-lg cursor-pointer group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h3 className="text-white font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-300 text-sm">{item.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
