import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Booking from "./pages/Booking";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Contact from "./pages/Contact";

/* FOOTER */
function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-8 mt-20">
      <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-4 gap-10">

        <div>
          <h2 className="text-2xl font-semibold tracking-[0.2em] uppercase">
            Taste Haven
          </h2>
          <p className="text-gray-400 mt-4 text-sm">
            Premium dining experience crafted with passion.
          </p>
        </div>

        <div>
          <h3 className="text-gray-400 text-sm tracking-[0.3em] uppercase mb-4">
            Explore
          </h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-gray-400 text-sm tracking-[0.3em] uppercase mb-4">
            Contact
          </h3>
          <p className="text-gray-300 text-sm">
            Abuja, Nigeria <br />
            +234 800 000 0000
          </p>
        </div>

        <div>
          <h3 className="text-gray-400 text-sm tracking-[0.3em] uppercase mb-4">
            Hours
          </h3>
          <p className="text-gray-300 text-sm">
            Mon - Sun <br />
            9am - 10pm
          </p>
        </div>

      </div>

      <div className="border-t border-white/10 mt-10 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Taste Haven
      </div>
    </footer>
  );
}

export default function App() {

  // CART STATE
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // PRICE PARSER
  const getPriceNumber = (price) => {
    return Number(price.replace(/[^0-9]/g, ""));
  };

  // TOTAL PRICE
  const totalPrice = cart.reduce((sum, item) => {
    return sum + getPriceNumber(item.price) * item.quantity;
  }, 0);

  const formatNaira = (value) => {
    return "₦" + value.toLocaleString();
  };

  return (
    <BrowserRouter>

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-10 py-5 bg-black text-white border-b border-white/10">

        <h1 className="text-2xl font-semibold tracking-[0.25em] uppercase">
          Taste Haven
        </h1>

        <div className="flex items-center gap-8 text-sm">

          <Link to="/" className="text-gray-300 hover:text-white">
            Home
          </Link>

          <Link to="/menu" className="text-gray-300 hover:text-white">
            Menu
          </Link>

          <Link to="/contact" className="text-gray-300 hover:text-white">
            Contact
          </Link>

          {/* CART BUTTON */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative bg-white text-black px-4 py-1 rounded-full"
          >
            🛒 Cart

            <span className="ml-2 text-xs font-bold">
              {cart.reduce((sum, i) => sum + i.quantity, 0)}
            </span>
          </button>

        </div>

      </nav>

      {/* PAGES */}
      <div className="pt-24">
        <Routes>

          <Route path="/" element={<Home />} />

          <Route
            path="/menu"
            element={
              <Menu
                cart={cart}
                setCart={setCart}
                setCartOpen={setCartOpen}
              />
            }
          />

          <Route path="/contact" element={<Contact />} />
<Route path="/booking" element={<Booking />} />
        </Routes>

        <Footer />
      </div>

      {/* OVERLAY */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* CART DRAWER */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          cartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Your Cart</h2>
          <button onClick={() => setCartOpen(false)}>✕</button>
        </div>

        {/* ITEMS */}
        <div className="p-4 space-y-4 overflow-y-auto h-[65%]">

          {cart.length === 0 ? (
            <p className="text-gray-500">Cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="border-b pb-3">

                <p className="font-medium">{item.name}</p>

                <p className="text-sm text-gray-500">
                  {item.quantity} × {item.price}
                </p>

                <button
                  onClick={() =>
                    setCart(cart.filter((i) => i.name !== item.name))
                  }
                  className="text-red-500 text-xs mt-1"
                >
                  Remove
                </button>

              </div>
            ))
          )}

        </div>

        {/* TOTAL */}
        {cart.length > 0 && (
          <div className="px-4 pb-2 border-t pt-3 flex justify-between font-semibold">
            <span>Total:</span>
            <span>{formatNaira(totalPrice)}</span>
          </div>
        )}

        {/* CHECKOUT */}
        {cart.length > 0 && (
          <div className="p-4">

            <a
              href={`https://wa.me/2348000000000?text=Hello, I want to order: ${cart
                .map((i) => `${i.quantity}x ${i.name}`)
                .join(", ")}. Total: ${formatNaira(totalPrice)}`}
              target="_blank"
              className="block text-center bg-black text-white py-3 rounded-lg"
            >
              Checkout via WhatsApp
            </a>

          </div>
        )}

      </div>

    </BrowserRouter>
  );
}