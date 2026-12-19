import { useState } from "react";
import { Helmet } from "react-helmet-async";

import bakeImage from "../assets/images/bake-house-items.png";
import breakfastImage from "../assets/images/string-hoppers-and-coconut.jpg";
import teaImage from "../assets/images/tea.jpg";
import parottaImage from "../assets/images/parotta.jpg";
import beefRottiImage from "../assets/images/beef-rotti.jpg";
import rollsImage from "../assets/images/rolls-and-cutlet-corner.jpg";
import pittuImage from "../assets/images/pittu.jpg";
import appamImage from "../assets/images/appam.jpg";
import breadImage from "../assets/images/bread.jpg";
import softDrinksImage from "../assets/images/soft-drinks.jpg";

const dishes = [
  [
    "Appam",
    "Breakfast",
    appamImage,
    "A soft centre with thin, crisp edges. Try it warm with curry.",
  ],

  [
    "Bakery Selection",
    "Bakery",
    bakeImage,
    "Freshly baked buns, cakes, patties and delicious bakery products.",
  ],

  [
    "Rolls & Cutlets",
    "Short eats",
    rollsImage,
    "Crispy and delicious snacks, perfect with a cup of tea.",
  ],

  [
    "String Hoppers",
    "Breakfast",
    breakfastImage,
    "Traditional steamed rice noodles served with coconut and curry.",
  ],

  [
    "Parotta",
    "Breakfast",
    parottaImage,
    "Soft and delicious layered flatbread, perfect with curry.",
  ],

  [
    "Beef Rotti",
    "Short eats",
    beefRottiImage,
    "A delicious folded rotti with a savoury beef filling.",
  ],

  [
    "Pittu",
    "Breakfast",
    pittuImage,
    "Traditional steamed flour and coconut with a light, crumbly texture.",
  ],

  [
    "Fresh Bread",
    "Bakery",
    breadImage,
    "Freshly baked bread, perfect for breakfast or evening tea.",
  ],

  [
    "Tea & Coffee",
    "Drinks",
    teaImage,
    "Enjoy freshly prepared milk tea, plain tea and hot coffee.",
  ],

  [
    "Soft Drinks",
    "Drinks",
    softDrinksImage,
    "Enjoy refreshing chilled soft drinks with your favourite meals and snacks.",
  ],
];

export function Dishes({ featured = false }) {
  const [filter, setFilter] = useState("All");

  const categories = [
    "All",
    "Breakfast",
    "Bakery",
    "Short eats",
    "Drinks",
  ];

  const items = featured
    ? dishes.slice(0, 3)
    : dishes.filter(
        (dish) => filter === "All" || dish[1] === filter
      );

  return (
    <>
      {/* Category Filters */}

      {!featured && (
        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {/* Menu Items */}

      <div className="grid">
        {items.map(([name, category, image, description]) => (
          <article key={name}>
            <img
              loading="lazy"
              src={image}
              alt={name}
            />

            <small>{category}</small>

            <h3>{name}</h3>

            <p>{description}</p>

            <a
              href={`https://wa.me/94757181903?text=${encodeURIComponent(
                `Hi Himas Hotel, I would like to know the price and availability of ${name}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about ${name} on WhatsApp`}
            >
              Ask on WhatsApp ↗
            </a>
          </article>
        ))}
      </div>
    </>
  );
}

function Menu() {
  return (
    <div className="wrap page">
      <Helmet>
        <title>Our Menu | Himas Hotel & Bake House</title>

        <meta
          name="description"
          content="Explore Himas Hotel & Bake House in Palamunai. Enjoy fresh breakfast, bakery products, short eats, tea, coffee and refreshing soft drinks."
        />
      </Helmet>

      <div className="page-banner">
        <small>Freshly Prepared Every Day</small>

        <h1>Our Menu</h1>

        <p>
          Explore our delicious breakfast meals, freshly baked
          products, tasty short eats and refreshing beverages.
        </p>
      </div>

      <Dishes />
    </div>
  );
}

export default Menu;