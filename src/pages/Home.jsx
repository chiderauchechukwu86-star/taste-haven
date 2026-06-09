import { Link } from "react-router-dom";
import heroImage from "../assets/images/hero.jpg";

import steak from "../assets/images/steak.jpg";
import pasta from "../assets/images/pasta.jpg";
import burger from "../assets/images/burger.jpg";

export default function Home() {
  return (
    <div className="pt-24">

      {/* HERO */}
      <section
        className="relative h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">

          <p className="uppercase tracking-[0.3em] text-sm mb-4">
            Premium Dining
          </p>

          <h1 className="text-5xl md:text-7xl font-light max-w-4xl leading-tight">
            Crafted Food.
            <br />
            <span className="font-semibold">
              Elevated Experience.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-gray-300 text-lg">
            Experience exceptional cuisine prepared with premium ingredients
            and served in an atmosphere designed for unforgettable moments.
          </p>

          {/* BUTTONS (FIXED) */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4">

            <Link
              to="/menu"
              className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-200 transition text-center"
            >
              View Menu
            </Link>

            <Link
              to="/booking"
              className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition text-center"
            >
              Book a Table
            </Link>

          </div>

        </div>
      </section>

      {/* FEATURED DISHES */}
      <section className="bg-white py-24">

        <div className="max-w-6xl mx-auto px-8">

          {/* TITLE */}
          <div className="text-center mb-14">
            <p className="text-sm tracking-[0.3em] text-gray-500 uppercase">
              Chef's Specials
            </p>

            <h2 className="text-4xl font-light mt-3">
              Featured Dishes
            </h2>

            <p className="text-gray-500 mt-4 max-w-xl mx-auto">
              A selection of our most loved meals, crafted with premium ingredients and refined techniques.
            </p>
          </div>

          {/* GRID */}
          <div className="grid md:grid-cols-3 gap-8">

            <div className="group">
              <div className="h-72 overflow-hidden rounded-2xl">
                <img
                  src={steak}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  alt="steak"
                />
              </div>
              <h3 className="mt-4 text-xl font-medium">Signature Steak</h3>
              <p className="text-gray-500 text-sm">Premium cut with herb butter</p>
            </div>

            <div className="group">
              <div className="h-72 overflow-hidden rounded-2xl">
                <img
                  src={pasta}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  alt="pasta"
                />
              </div>
              <h3 className="mt-4 text-xl font-medium">Truffle Pasta</h3>
              <p className="text-gray-500 text-sm">Creamy parmesan & truffle</p>
            </div>

            <div className="group">
              <div className="h-72 overflow-hidden rounded-2xl">
                <img
                  src={burger}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  alt="burger"
                />
              </div>
              <h3 className="mt-4 text-xl font-medium">Classic Burger</h3>
              <p className="text-gray-500 text-sm">Juicy beef with cheddar</p>
            </div>

          </div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="bg-[#f8f8f8] py-24">

        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">

          <div>

            <p className="text-sm tracking-[0.3em] text-gray-500 uppercase">
              Our Story
            </p>

            <h2 className="text-4xl font-light mt-4 leading-snug">
              A passion for fine dining{" "}
              <span className="font-semibold">and unforgettable taste</span>
            </h2>

            <p className="text-gray-600 mt-6 leading-7">
              At Taste Haven, we believe food is more than nourishment — it is an experience.
              Every dish is carefully crafted using premium ingredients.
            </p>

            <p className="text-gray-600 mt-4 leading-7">
              From intimate dinners to celebratory gatherings, we create lasting memories.
            </p>

            {/* STATS */}
            <div className="flex gap-10 mt-10">

              <div>
                <h3 className="text-3xl font-semibold">10+</h3>
                <p className="text-gray-500 text-sm">Years Experience</p>
              </div>

              <div>
                <h3 className="text-3xl font-semibold">50+</h3>
                <p className="text-gray-500 text-sm">Signature Dishes</p>
              </div>

              <div>
                <h3 className="text-3xl font-semibold">1000+</h3>
                <p className="text-gray-500 text-sm">Happy Guests</p>
              </div>

            </div>

          </div>

          {/* IMAGE */}
          <div className="relative">

            <img
              src={heroImage}
              className="rounded-2xl h-[500px] w-full object-cover"
              alt="restaurant"
            />

            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-lg">
              <p className="text-sm text-gray-500">Established</p>
              <h3 className="text-2xl font-semibold">2015</h3>
            </div>

          </div>

        </div>

      </section>

    </div>
  );
}