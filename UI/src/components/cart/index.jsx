import { Link } from "react-router-dom";
import { useCart } from "../../core/contexts/cartContext";

const Cart = () => {
  const {
    cartItems,
    incrementQty,
    decrementQty,
    removeItem,
    clearCart,
    getCartTotal,
    getCartCount,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="p-6 text-center text-gray-600 py-16">
        <h2 className="text-xl font-semibold">Your Cart is Empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6">
      <h2 className="text-2xl font-bold mb-6 text-center sm:text-left">
        Shopping Cart
      </h2>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-[80px_1fr_auto_auto] gap-4 items-center bg-white shadow-md p-4 rounded-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-20 h-20 object-contain mx-auto sm:mx-0"
            />
            <div className="text-center sm:text-left">
              <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-gray-600">${item.price}</p>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <button
                onClick={() => decrementQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                -
              </button>
              <span className="font-semibold w-6 text-center">
                {item.quantity}
              </span>
              <button
                onClick={() => incrementQty(item.id)}
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                +
              </button>
            </div>
            <div className="flex justify-center sm:justify-end">
              <button
                onClick={() => removeItem(item.id)}
                className="text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-[linear-gradient(135deg,#1e3c72,#2a5298)] text-white rounded-lg shadow-md">
        <div className="flex justify-between text-lg font-medium">
          <span>Total Items:</span>
          <span>{getCartCount()}</span>
        </div>
        <div className="flex justify-between text-lg font-bold mt-2">
          <span>Total Price:</span>
          <span>${getCartTotal().toFixed(2)}</span>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row gap-3 sm:justify-between">
          <button
            onClick={clearCart}
            className="px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Clear Cart
          </button>
          <Link to="/checkout">
            <button className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600">
              Checkout
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
