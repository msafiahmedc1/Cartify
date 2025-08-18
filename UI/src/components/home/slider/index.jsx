import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GetProductsData } from "../../../services";

const Slider = () => {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await GetProductsData();
      setProducts(data.slice(0, 9));
    };
    fetchProducts();

    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    updateItemsPerPage();
    window.addEventListener("resize", updateItemsPerPage);
    return () => window.removeEventListener("resize", updateItemsPerPage);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerPage >= products.length ? 0 : prev + itemsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - itemsPerPage < 0
        ? products.length - itemsPerPage
        : prev - itemsPerPage
    );
  };

  return (
    <section className="pt-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-[linear-gradient(135deg,#1e3c72,#2a5298)]">
          Featured Products
        </h2>
        <p className="mt-3 text-gray-600 max-w-xl mx-auto">
          Discover our handpicked selection of top-quality items, curated just
          for you.
        </p>
      </div>
      <div className="relative flex justify-center items-center">
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:scale-105 transition z-20"
        >
          <ChevronLeft className="text-gray-800" />
        </button>
        <div className="flex gap-6 sm:gap-8 px-6 sm:px-10">
          {products
            .slice(currentIndex, currentIndex + itemsPerPage)
            .map((product) => (
              <div
                key={product.id}
                className="bg-[linear-gradient(135deg,#1e3c72,#2a5298)] rounded-xl shadow-lg overflow-hidden w-72 min-w-[18rem] transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-48 object-contain transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-white mb-4 text-center truncate">
                    {product.title}
                  </h3>
                  <Link to={`/product-detail/${product.id}`}>
                    <button className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/40 transform active:scale-95">
                      Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
        </div>
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-white p-2 rounded-full shadow hover:scale-105 transition z-20"
        >
          <ChevronRight className="text-gray-800" />
        </button>
      </div>
    </section>
  );
};

export default Slider;
