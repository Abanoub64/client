import { ProductsType } from "@/app/types";

const products: ProductsType = [
  {
    id: 1,
    name: "Adidas CoreFit T-Shirt",
    shortDescription: "Comfortable Adidas t-shirt designed for everyday wear.",
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet consectetur adipisicing elit lorem ipsum dolor sit. High-quality cotton, breathable, and perfect for workouts.",
    price: 39.9,
    sizes: ["s", "m", "l", "xl", "xxl"],
    colors: ["gray", "purple", "green"],
    category: "t-shirts",
    images: {
      gray: "/products/1g.png",
      purple: "/products/1p.png",
      green: "/products/1gr.png",
    },
  },
  {
    id: 2,
    name: "Nike AirFlex Hoodie",
    shortDescription: "Premium Nike hoodie with a soft fleece interior.",
    description:
      "High-quality hoodie made for warmth and comfort. Perfect for winter and casual outings. Crafted with Nike's AirFlex fabric technology.",
    price: 59.9,
    sizes: ["m", "l", "xl"],
    colors: ["black", "white"],
    category: "hoodies",
    images: {
      black: "/products/2b.png",
      white: "/products/2w.png",
    },
  },
  {
    id: 3,
    name: "Puma Street Joggers",
    shortDescription: "Lightweight joggers made for daily comfort.",
    description:
      "Durable and stylish joggers from Puma. Ideal for gym training or casual wear, with premium stitching and breathable fabric.",
    price: 45.0,
    sizes: ["s", "m", "l", "xl"],
    colors: ["gray", "navy"],
    category: "pants",
    images: {
      gray: "/products/3g.png",
      navy: "/products/3n.png",
    },
  },
  {
    id: 4,
    name: "Under Armour DryFit Shorts",
    shortDescription: "Breathable sports shorts for intense workouts.",
    description:
      "Under Armour shorts with moisture-wicking tech. Allows full mobility and keeps you cool while training.",
    price: 29.9,
    sizes: ["m", "l", "xl"],
    colors: ["black", "blue"],
    category: "shorts",
    images: {
      black: "/products/4b.png",
      blue: "/products/4bl.png",
    },
  },
  {
    id: 5,
    name: "New Balance Training Shoes",
    shortDescription: "Lightweight running shoes with high grip.",
    description:
      "Designed for maximum stability and comfort during long runs. Breathable mesh layers and durable rubber sole.",
    price: 89.99,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["white", "red"],
    category: "shoes",
    images: {
      white: "/products/5w.png",
      red: "/products/5r.png",
    },
  },
  {
    id: 6,
    name: "Reebok Power Tank",
    shortDescription: "Sleeveless tank for workouts and summer wear.",
    description:
      "Comfortable and flexible tank top made from soft cotton. Ideal for gym, running, or casual summer outfits.",
    price: 24.99,
    sizes: ["s", "m", "l"],
    colors: ["black", "yellow"],
    category: "tanks",
    images: {
      black: "/products/6b.png",
      yellow: "/products/6y.png",
    },
  },
  {
    id: 7,
    name: "Jordan Classic Cap",
    shortDescription: "Iconic Jordan cap with adjustable fit.",
    description:
      "Stylish streetwear cap featuring classic Air Jordan branding. Adjustable strap and breathable fabric.",
    price: 19.99,
    sizes: ["one-size"],
    colors: ["black", "red"],
    category: "accessories",
    images: {
      black: "/products/7b.png",
      red: "/products/7r.png",
    },
  },
  {
    id: 8,
    name: "Adidas Runner Backpack",
    shortDescription: "Durable backpack designed for athletes.",
    description:
      "Water-resistant, multi-pocket backpack perfect for gym gear, laptops, or travel. Strong zippers and padded support.",
    price: 49.99,
    sizes: ["one-size"],
    colors: ["gray", "blue"],
    category: "bags",
    images: {
      gray: "/products/8g.png",
      blue: "/products/8b.png",
    },
  },
];
const ProductList = () => {
  return <div className="">ProductList</div>;
};

export default ProductList;
