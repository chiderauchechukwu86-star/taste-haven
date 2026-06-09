import steak from "../assets/images/steak.jpg";
import pasta from "../assets/images/pasta.jpg";
import salmon from "../assets/images/salmon.jpg";
import chicken from "../assets/images/chicken.jpg";
import burger from "../assets/images/burger.jpg";
import lavaCake from "../assets/images/lava-cake.jpg";

export default function Menu({ cart, setCart, setCartOpen }) {

  const menuItems = [
    {
      image: steak,
      name: "Signature Steak",
      category: "Main Course",
      price: "₦18,500",
      description:
        "Grilled to perfection with herb butter and seasonal vegetables.",
    },
    {
      image: pasta,
      name: "Truffle Pasta",
      category: "Pasta",
      price: "₦12,000",
      description:
        "Creamy parmesan sauce finished with black truffle shavings.",
    },
    {
      image: salmon,
      name: "Salmon Delight",
      category: "Seafood",
      price: "₦16,000",
      description:
        "Pan-seared salmon served with citrus glaze and greens.",
    },
    {
      image: chicken,
      name: "Chicken Supreme",
      category: "Chef's Choice",
      price: "₦10,500",
      description:
        "Tender chicken breast with roasted potatoes and garlic sauce.",
    },
    {
      image: burger,
      name: "Classic Burger",
      category: "Grill",
      price: "₦8,500",
      description:
        "Premium beef patty, cheddar cheese and house-made sauce.",
    },
    {
      image: lavaCake,
      name: "Chocolate Lava Cake",
      category: "Dessert",
      price: "₦6,000",
      description:
        "Rich chocolate cake with a warm molten center.",
    },
  ];

  // ✅ ADD TO CART
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);

      if (existing) {
        return prev.map((i) =>
          i.name === item.name
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { ...item, quantity: 1 }];
    });

    setCartOpen(true); // auto open drawer
  };

  return (
    <div className="bg-[#f8f8f8] min-h-screen pt-24">

      {/* HEADER */}
      <section className="max-w-6xl mx-auto px-8 pt-20 pb-16">
        <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-3">
          Our Selection
        </p>

        <h1 className="text-5xl font-light text-black">
          Curated Menu
        </h1>

        <p className="mt-5 max-w-2xl text-gray-600">
          Every dish is prepared with attention to detail,
          premium ingredients, and a focus on exceptional taste.
        </p>
      </section>

      {/* MENU GRID */}
      <section className="max-w-6xl mx-auto px-8 pb-24">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* IMAGE */}
              <div className="h-56 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-500">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-semibold text-black mt-1">
                      {item.name}
                    </h3>
                  </div>

                  <span className="font-semibold text-black">
                    {item.price}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-6">
                  {item.description}
                </p>

                {/* BUTTON */}
                <button
                  onClick={() => addToCart(item)}
                  className="mt-6 w-full border border-black text-black py-3 rounded-full hover:bg-black hover:text-white transition"
                >
                  Add to Cart
                </button>

              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}