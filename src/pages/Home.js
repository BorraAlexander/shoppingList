import { useTitle } from "../hooks/useTitle";
import { ProductCard } from "../components";

export const Home = () => {
  useTitle("Home");

  const products = [
    {
      id: 1,
      name: "Sony Wh-Ch510 Bluetooth Wireless",
      price: 149,
      image: "/assets/images/1001.png",
    },
    {
      id: 2,
      name: "boAt Rockerz 450",
      price: 49,
      image: "/assets/images/1002.png",
    },
    {
      id: 3,
      name: "JBL Tune 760NC",
      price: 179,
      image: "/assets/images/1003.png",
    },
    {
      id: 4,
      name: "Logitech H111 Wired",
      price: 39,
      image: "/assets/images/1004.png",
    },
    {
      id: 5,
      name: "APPLE Airpods Max Bluetooth Headset",
      price: 199,
      image: "/assets/images/1005.png",
    },
    {
      id: 6,
      name: "ZEBRONICS Zeb-Thunder Wired",
      price: 29,
      image: "/assets/images/1006.png",
    },
    {
      id: 8,
      name: "Sennheiser HD 450BT",
      price: 199,
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90",
    },

    {
      id: 9,
      name: "AKG K92 Studio Headphones",
      price: 159,
      image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439",
    },

    {
      id: 10,
      name: "HyperX Cloud II Gaming Headset",
      price: 169,
      image: "https://images.unsplash.com/photo-1599669454699-248893623440",
    },
    {
      id: 11,
      name: "Marshall Major IV",
      price: 179,
      image: "https://images.unsplash.com/photo-1524678606370-a47ad25cb82a",
    },
    {
      id: 12,
      name: "Skullcandy Crusher Evo",
      price: 149,
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b",
    },
    {
      id: 13,
      name: "SteelSeries Arctis 7",
      price: 209,
      image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68",
    },
    {
      id: 14,
      name: "Nothing Ear Wireless",
      price: 129,
      image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46",
    },
  ];
  return (
    <main>
      <section className="products">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </main>
  );
};
