import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Star } from "lucide-react";
import { GetProductById } from "../../services";
import { useCart } from "../../core/contexts/cartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await GetProductById(id);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-medium">
        Loading...
      </div>
    );
  }

  return (
    <section className="bg-white py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="w-[80%] md:w-[70%] rounded-2xl shadow-lg border p-4 bg-gray-50"
          />
        </div>
        <div className="space-y-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-snug">
            {product.title}
          </h1>
          <p className="text-gray-600">{product.description}</p>
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={20}
                  className={
                    i < Math.round(product.rating.rate)
                      ? "fill-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="text-gray-500 text-sm">
              ({product.rating.count} reviews)
            </span>
          </div>
          <div className="text-2xl font-semibold text-gray-900">
            ${product.price}
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-full md:w-auto px-6 py-3 rounded-2xl text-lg shadow-md bg-gradient-to-br from-[#1e3c72] to-[#2a5298] text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;
