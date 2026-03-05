"use client";
import { useState } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice: number;
  category: string;
  rating: number;
  reviews: number;
  badge: string;
  emoji: string;
  color: string;
  accent: string;
  btn: string;
}

interface Banner {
  title: string;
  sub: string;
  desc: string;
  cta: string;
  emoji: string;
  from: string;
  to: string;
}

interface SideBanner {
  label: string;
  sub: string;
  emoji: string;
  from: string;
  to: string;
}

interface Stat {
  label: string;
  value: string;
  emoji: string;
}

interface Feature {
  emoji: string;
  title: string;
  desc: string;
}

interface FooterCol {
  title: string;
  links: string[];
}

const products: Product[] = [
  { id: 1, name: "Air Max Pro Sneakers", price: 129.99, oldPrice: 179.99, category: "Footwear", rating: 4.8, reviews: 2341, badge: "Best Seller", emoji: "👟", color: "bg-red-100", accent: "text-red-500", btn: "bg-red-400 hover:bg-red-500" },
  { id: 2, name: "Wireless Headphones", price: 249.99, oldPrice: 349.99, category: "Electronics", rating: 4.9, reviews: 1892, badge: "Top Rated", emoji: "🎧", color: "bg-blue-100", accent: "text-blue-500", btn: "bg-blue-400 hover:bg-blue-500" },
  { id: 3, name: "Premium Leather Jacket", price: 199.99, oldPrice: 299.99, category: "Fashion", rating: 4.7, reviews: 987, badge: "New", emoji: "🧥", color: "bg-purple-100", accent: "text-purple-500", btn: "bg-purple-400 hover:bg-purple-500" },
  { id: 4, name: "Smart Watch Series X", price: 399.99, oldPrice: 499.99, category: "Electronics", rating: 4.9, reviews: 3210, badge: "Hot 🔥", emoji: "⌚", color: "bg-orange-100", accent: "text-orange-500", btn: "bg-orange-400 hover:bg-orange-500" },
  { id: 5, name: "Yoga Mat Ultra Grip", price: 59.99, oldPrice: 89.99, category: "Sports", rating: 4.6, reviews: 654, badge: "Sale", emoji: "🧘", color: "bg-green-100", accent: "text-green-500", btn: "bg-green-400 hover:bg-green-500" },
  { id: 6, name: "Minimalist Backpack", price: 89.99, oldPrice: 129.99, category: "Accessories", rating: 4.7, reviews: 1203, badge: "Trending", emoji: "🎒", color: "bg-yellow-100", accent: "text-yellow-600", btn: "bg-yellow-400 hover:bg-yellow-500" },
  { id: 7, name: "Steel Water Bottle", price: 34.99, oldPrice: 49.99, category: "Lifestyle", rating: 4.8, reviews: 4521, badge: "Eco Pick", emoji: "🥤", color: "bg-teal-100", accent: "text-teal-500", btn: "bg-teal-400 hover:bg-teal-500" },
  { id: 8, name: "Polarized Sunglasses", price: 79.99, oldPrice: 119.99, category: "Accessories", rating: 4.5, reviews: 876, badge: "Summer", emoji: "🕶️", color: "bg-pink-100", accent: "text-pink-500", btn: "bg-pink-400 hover:bg-pink-500" },
  { id: 9, name: "Mechanical Keyboard RGB", price: 149.99, oldPrice: 199.99, category: "Electronics", rating: 4.8, reviews: 2109, badge: "Gamer Fav", emoji: "⌨️", color: "bg-indigo-100", accent: "text-indigo-500", btn: "bg-indigo-400 hover:bg-indigo-500" },
  { id: 10, name: "Scented Candle Set", price: 44.99, oldPrice: 64.99, category: "Home", rating: 4.9, reviews: 3320, badge: "Gift Idea", emoji: "🕯️", color: "bg-amber-100", accent: "text-amber-600", btn: "bg-amber-400 hover:bg-amber-500" },
  { id: 11, name: "Running Shorts Pro", price: 39.99, oldPrice: 59.99, category: "Sports", rating: 4.6, reviews: 745, badge: "New Arrival", emoji: "🩳", color: "bg-lime-100", accent: "text-lime-600", btn: "bg-lime-400 hover:bg-lime-500" },
  { id: 12, name: "Perfume Noir Elixir", price: 119.99, oldPrice: 159.99, category: "Beauty", rating: 4.9, reviews: 1567, badge: "Luxury", emoji: "🌹", color: "bg-rose-100", accent: "text-rose-500", btn: "bg-rose-400 hover:bg-rose-500" },
];

const categories: string[] = ["All", "Electronics", "Fashion", "Footwear", "Sports", "Accessories", "Lifestyle", "Home", "Beauty"];

const banners: Banner[] = [
  { title: "Summer Sale", sub: "Up to 50% OFF", desc: "Shop the season's hottest deals", cta: "Shop Now", emoji: "☀️", from: "from-orange-400", to: "to-red-500" },
  { title: "New Tech Drops", sub: "Latest Gadgets", desc: "Cutting-edge electronics for modern living", cta: "Explore", emoji: "⚡", from: "from-blue-500", to: "to-purple-600" },
  { title: "Free Shipping", sub: "Orders over $50", desc: "Fast delivery to your doorstep", cta: "Learn More", emoji: "🚚", from: "from-teal-400", to: "to-green-500" },
];

const sideBanners: SideBanner[] = [
  { label: "Electronics", sub: "Gadgets & more", emoji: "💻", from: "from-blue-500", to: "to-purple-600" },
  { label: "Fashion Week", sub: "Style Drops", emoji: "👗", from: "from-pink-500", to: "to-rose-600" },
  { label: "Sports & Fitness", sub: "Level up", emoji: "🏃", from: "from-teal-400", to: "to-green-500" },
];

const stats: Stat[] = [
  { label: "Products", value: "50K+", emoji: "📦" },
  { label: "Happy Customers", value: "2M+", emoji: "😊" },
  { label: "5-Star Reviews", value: "180K+", emoji: "⭐" },
  { label: "Countries Shipped", value: "85+", emoji: "🌍" },
];

const features: Feature[] = [
  { emoji: "🚚", title: "Free Shipping", desc: "On orders over $50" },
  { emoji: "🔒", title: "Secure Payment", desc: "100% secure transactions" },
  { emoji: "↩️", title: "Easy Returns", desc: "30-day return policy" },
  { emoji: "💬", title: "24/7 Support", desc: "Always here to help" },
];

const footerCols: FooterCol[] = [
  { title: "Shop", links: ["New Arrivals", "Best Sellers", "Sale", "Brands", "Gift Cards"] },
  { title: "Support", links: ["FAQ", "Shipping Info", "Returns", "Track Order", "Contact Us"] },
  { title: "Company", links: ["About Us", "Careers", "Press", "Privacy Policy", "Terms"] },
];

const paymentIcons: string[] = ["💳", "🏦", "📱", "🅿️"];

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={s <= Math.round(rating) ? "text-yellow-400 text-sm" : "text-gray-200 text-sm"}>
          ★
        </span>
      ))}
      <span className="text-xs text-gray-400 ml-1">{rating}</span>
    </div>
  );
}

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  wishlisted: boolean;
  onWishlist: () => void;
}

function ProductCard({ product, onAdd, wishlisted, onWishlist }: ProductCardProps) {
  const disc: number = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
  const btnBase: string = product.btn.split(" ")[0];

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className={`${product.color} h-48 flex items-center justify-center relative`}>
        <span className="text-8xl">{product.emoji}</span>
        <span className={`absolute top-3 left-3 ${btnBase} text-white text-xs font-bold px-3 py-1 rounded-full`}>
          {product.badge}
        </span>
        <span className="absolute top-3 right-3 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded-full">
          -{disc}%
        </span>
        <button
          onClick={onWishlist}
          className="absolute bottom-3 right-3 bg-white rounded-full w-8 h-8 flex items-center justify-center shadow-md hover:scale-110 transition-transform"
        >
          {wishlisted ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="p-4">
        <p className={`text-xs font-bold uppercase tracking-wider mb-1 ${product.accent}`}>{product.category}</p>
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2">{product.name}</h3>
        <Stars rating={product.rating} />
        <p className="text-xs text-gray-400 mt-0.5">{product.reviews.toLocaleString()} reviews</p>
        <div className="flex items-center gap-2 mt-3 mb-4">
          <span className="text-xl font-black text-gray-900">${product.price}</span>
          <span className="text-sm text-gray-300 line-through">${product.oldPrice}</span>
        </div>
        <div className="flex gap-2">
          <Link href="/checkout">
          <button
            onClick={() => onAdd(product)}
            className={`flex-1 ${product.btn} text-white font-bold py-2.5 rounded-xl text-sm transition-colors`}
          >
            Buy Now
          </button>
          </Link>
          <button
            onClick={() => onAdd(product)}
            className={`border-2 ${product.accent.replace("text-", "border-")} ${product.accent} font-bold px-3 rounded-xl hover:opacity-70 transition-opacity`}
          >
            🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCat, setActiveCat] = useState<string>("All");
  const [cart, setCart] = useState<Product[]>([]);
  const [toast, setToast] = useState<string>("");
  const [activeBanner, setActiveBanner] = useState<number>(0);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const filtered: Product[] = activeCat === "All" ? products : products.filter((p) => p.category === activeCat);

  function addToCart(p: Product): void {
    setCart((c) => [...c, p]);
    setToast(p.name);
    setTimeout(() => setToast(""), 2500);
  }

  function toggleWish(id: number): void {
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));
  }

  const b: Banner = banners[activeBanner];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-gray-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm">
          <span>🛒</span>
          <span>
            <strong>{toast}</strong> added to cart!
          </span>
        </div>
      )}

      {/* Announcement Bar */}
      <div className="bg-gray-900 text-white text-center py-2 text-sm tracking-wide">
        🚀 Free shipping on orders over $50 · Use code <strong>SAVE20</strong> for 20% off
      </div>

      {/* Navbar */}
      <header className="bg-white/95 backdrop-blur border-b border-gray-100 sticky top-0 z-40 px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center text-white font-black text-lg">
            ✦
          </div>
          <span className="font-black text-xl bg-gradient-to-r from-violet-500 to-purple-700 bg-clip-text text-transparent">
            NexShop
          </span>
        </div>

        <nav className="flex gap-7">
          {["Home", "Products", "Deals", "About", "Contact"].map((n) => (
            <a
              key={n}
              href="#"
              className={`text-sm font-medium no-underline transition-colors ${
                n === "Home"
                  ? "text-violet-600 font-bold border-b-2 border-violet-500 pb-0.5"
                  : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {n}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="bg-gray-100 rounded-full px-4 py-2 flex items-center gap-2">
            <span className="text-gray-400 text-sm">🔍</span>
            <input
              className="bg-transparent outline-none text-sm w-36 placeholder-gray-400"
              placeholder="Search products..."
            />
          </div>
          <button className="text-xl bg-transparent border-none cursor-pointer">👤</button>
          <div className="relative">
            <button className="text-xl bg-transparent border-none cursor-pointer">🛒</button>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-violet-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Hero Banners */}
      <div className="px-10 pt-7 grid grid-cols-3 gap-5">
        <div className={`col-span-2 bg-gradient-to-br ${b.from} ${b.to} rounded-3xl p-14 text-white relative overflow-hidden min-h-64`}>
          <div className="absolute right-0 top-0 text-9xl opacity-10 pointer-events-none select-none">{b.emoji}</div>
          <p className="text-4xl mb-1">{b.emoji}</p>
          <p className="text-xs font-bold uppercase tracking-widest opacity-80 mb-2">{b.sub}</p>
          <h1 className="text-5xl font-black mb-3 leading-tight">{b.title}</h1>
          <p className="opacity-80 mb-7 max-w-sm text-sm">{b.desc}</p>
          <button className="bg-white text-gray-800 font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm">
            {b.cta} →
          </button>
          <div className="flex gap-2 mt-6">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveBanner(i)}
                className={`h-2 rounded-full transition-all border-none cursor-pointer ${
                  i === activeBanner ? "w-6 bg-white" : "w-2 bg-white/40"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {sideBanners.map((card) => (
            <div
              key={card.label}
              className={`bg-gradient-to-br ${card.from} ${card.to} rounded-2xl p-4 text-white flex items-center justify-between flex-1 cursor-pointer hover:scale-105 transition-transform`}
            >
              <div>
                <p className="text-xs opacity-75 uppercase tracking-wide">{card.sub}</p>
                <p className="font-black text-lg">{card.label}</p>
              </div>
              <span className="text-4xl">{card.emoji}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mx-10 my-7 bg-white rounded-2xl py-5 px-10 flex justify-around shadow-sm">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-3xl">{s.emoji}</p>
            <p className="text-2xl font-black text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-400">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Products Section */}
      <section className="px-10 pb-16">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-3xl font-black text-gray-900">Our Products</h2>
            <p className="text-gray-400 mt-1">Discover our curated collection</p>
          </div>
          <div className="flex gap-2 flex-wrap justify-end max-w-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border-none cursor-pointer ${
                  activeCat === cat
                    ? "bg-violet-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onAdd={addToCart}
              wishlisted={wishlist.includes(p.id)}
              onWishlist={() => toggleWish(p.id)}
            />
          ))}
        </div>
      </section>

      {/* Email Promo Banner */}
      <div className="mx-10 mb-16 bg-gray-900 rounded-3xl p-14 flex items-center justify-between overflow-hidden relative">
        <div className="absolute right-10 text-9xl opacity-10 select-none pointer-events-none">🎁</div>
        <div className="text-white">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-2">Limited Time Offer</p>
          <h2 className="text-4xl font-black mb-3">Get 20% off your first order</h2>
          <p className="text-gray-400 mb-7 text-sm">
            Sign up and use code <strong className="text-white">SAVE20</strong> at checkout
          </p>
          <div className="flex gap-3">
            <input
              placeholder="Enter your email"
              className="bg-white/10 border border-white/10 text-white placeholder-gray-500 rounded-full px-5 py-3 text-sm outline-none w-64"
            />
            <button className="bg-gradient-to-r from-violet-500 to-purple-700 text-white font-bold px-6 py-3 rounded-full text-sm hover:opacity-90 transition-opacity">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mx-10 mb-16 grid grid-cols-4 gap-5">
        {features.map((f) => (
          <div key={f.title} className="bg-white rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition-shadow">
            <p className="text-4xl mb-3">{f.emoji}</p>
            <p className="font-bold text-gray-900 text-base">{f.title}</p>
            <p className="text-gray-400 text-sm mt-1">{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white px-10 pt-12 pb-8">
        <div className="grid grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center font-black text-lg">
                ✦
              </div>
              <span className="font-black text-xl">NexShop</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your ultimate destination for premium products at unbeatable prices.
            </p>
          </div>
          {footerCols.map((col) => (
            <div key={col.title}>
              <p className="font-bold mb-4">{col.title}</p>
              {col.links.map((link) => (
                <p key={link} className="text-gray-400 text-sm mb-2.5 cursor-pointer hover:text-white transition-colors">
                  {link}
                </p>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex justify-between items-center">
          <p className="text-gray-500 text-sm">© 2026 NexShop. All rights reserved.</p>
          <div className="flex gap-3">
            {paymentIcons.map((icon) => (
              <div key={icon} className="bg-white/10 px-3 py-1.5 rounded-lg text-lg">
                {icon}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}