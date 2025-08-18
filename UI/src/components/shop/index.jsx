import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GetProductsData } from "../../services";
import { useCart } from "../../core/contexts/cartContext";

const Shop = () => {
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await GetProductsData();
      setProducts(data.slice(0, 16));
    };
    fetchProducts();
  }, []);

  return (
    <section className="px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold bg-clip-text text-transparent bg-[linear-gradient(135deg,#1e3c72,#2a5298)]">
          Shop Our Collection
        </h2>
        <p className="mt-3 text-gray-600 max-w-xl mx-auto">
          Browse through our exclusive selection of products crafted just for
          you.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-6 lg:px-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
          >
            <Link to={`/product-detail/${product.id}`}>
              <div className="relative overflow-hidden bg-gray-50 flex items-center justify-center h-48">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-40 object-contain transition-transform duration-300 hover:scale-110"
                />
              </div>
            </Link>
            <div className="p-5">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                {product.title}
              </h3>
              <p className="text-xl font-bold text-[linear-gradient(135deg,#1e3c72,#2a5298)] mb-2">
                ${product.price}
              </p>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {product.description}
              </p>
              <button
                onClick={() => addToCart(product)}
                className="w-full bg-[linear-gradient(135deg,#1e3c72,#2a5298)] text-white py-2 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Shop;
