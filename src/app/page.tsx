"use client";

import { useMemo, useState, useEffect } from "react";
import {
  Search, ShoppingCart, Store, LayoutDashboard,
  Package, Heart, Star, Menu, Plus, Minus
} from "lucide-react";

const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 2499, old: 3999, rating: 4.8, seller: "TechZone", image: "🎧" },
  { id: 2, name: "Smart Watch Pro", category: "Electronics", price: 3299, old: 4999, rating: 4.6, seller: "Gadget Hub", image: "⌚" },
  { id: 3, name: "Running Shoes", category: "Fashion", price: 1899, old: 2999, rating: 4.5, seller: "Urban Wear", image: "👟" },
  { id: 4, name: "Premium Backpack", category: "Fashion", price: 1299, old: 1999, rating: 4.7, seller: "Style Store", image: "🎒" },
  { id: 5, name: "Coffee Maker", category: "Home", price: 2799, old: 3599, rating: 4.4, seller: "HomeKart", image: "☕" },
  { id: 6, name: "Desk Lamp", category: "Home", price: 899, old: 1499, rating: 4.3, seller: "Bright Living", image: "💡" },
  { id: 7, name: "Skincare Set", category: "Beauty", price: 1499, old: 2199, rating: 4.8, seller: "Glow Store", image: "🧴" },
  { id: 8, name: "Sunglasses", category: "Fashion", price: 999, old: 1599, rating: 4.2, seller: "Urban Wear", image: "🕶️" },
];


function SellerDashboard() {
  const [items, setItems] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Electronics");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("10");
  const [message, setMessage] = useState("");

  async function loadProducts() {
    const res = await fetch("/api/products");
    const data = await res.json();
    if (data.success) setItems(data.products);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  async function createProduct(e: React.FormEvent) {
    e.preventDefault();

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, category, price, stock }),
    });

    const data = await res.json();
    setMessage(data.message);

    if (data.success) {
      setName("");
      setPrice("");
      setStock("10");
      loadProducts();
    }
  }

  async function deleteProduct(id: number) {
    if (!confirm("Delete this product?")) return;

    const res = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();
    setMessage(data.message);

    if (data.success) loadProducts();
  }

  return (
    <section>
      <h1 className="text-3xl font-extrabold">Seller Dashboard</h1>
      <p className="mt-2 text-slate-500">Manage your marketplace products.</p>

      <form onSubmit={createProduct} className="mt-6 grid gap-3 rounded-2xl border bg-white p-6 md:grid-cols-2">
        <h2 className="font-bold md:col-span-2">Add New Product</h2>
        <input required value={name} onChange={e => setName(e.target.value)} placeholder="Product name" className="rounded-xl border p-3" />
        <select value={category} onChange={e => setCategory(e.target.value)} className="rounded-xl border p-3">
          <option>Electronics</option>
          <option>Fashion</option>
          <option>Home</option>
          <option>Beauty</option>
        </select>
        <input required type="number" min="1" value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" className="rounded-xl border p-3" />
        <input required type="number" min="0" value={stock} onChange={e => setStock(e.target.value)} placeholder="Stock quantity" className="rounded-xl border p-3" />
        <button className="rounded-xl bg-indigo-600 p-3 font-bold text-white md:col-span-2">Create Product</button>
        {message && <p className="text-sm text-indigo-600 md:col-span-2">{message}</p>}
      </form>

      <div className="mt-7 rounded-2xl border bg-white p-6">
        <h2 className="font-bold">Product Inventory ({items.length})</h2>
        {items.map(p => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-3 border-b py-4">
            <div>
              <p className="font-semibold">{p.name}</p>
              <p className="text-xs text-slate-500">{p.category} · ₹{p.price} · Stock: {p.stock}</p>
            </div>
            <button onClick={() => deleteProduct(p.id)} className="rounded-lg bg-red-50 px-4 py-2 text-sm font-semibold text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </section>
  );
}


export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [view, setView] = useState("Storefront");

  
  const [apiProducts, setApiProducts] = useState<typeof products>([]);

  const catalog = apiProducts.length ? apiProducts : products;

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setApiProducts(data.products);
        }
      })
      .catch(error => console.error("Product API error:", error));
  }, []);


  const filtered = useMemo(() => (apiProducts.length ? apiProducts : products).filter(p =>
  (category === "All" || p.category === category) &&
  (p.name.toLowerCase().includes(search.toLowerCase()) ||
   p.seller.toLowerCase().includes(search.toLowerCase()))
), [category, search, apiProducts]);

  const count = Object.values(cart).reduce((a, b) => a + b, 0);

  function add(id: number) {
    setCart(old => ({ ...old, [id]: (old[id] || 0) + 1 }));
  }

  const total = catalog.reduce(
    (sum, p) => sum + p.price * (cart[p.id] || 0),
    0
  );

  

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-indigo-600 p-2 text-white"><Store size={23}/></div>
            <span className="text-xl font-extrabold tracking-tight">Market<span className="text-indigo-600">Sphere</span></span>
          </div>
          <div className="hidden flex-1 items-center rounded-xl bg-slate-100 px-4 py-3 md:flex md:max-w-xl">
            <Search size={18} className="text-slate-400"/>
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search products or sellers..."
              className="ml-3 w-full bg-transparent text-sm outline-none"/>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setView("Storefront")} className="hidden text-sm font-semibold text-slate-600 md:block">Shop</button>
            <button onClick={() => setView("Seller")} className="hidden text-sm font-semibold text-slate-600 md:block">Sell</button>
            <button onClick={() => setView("Admin")} className="hidden text-sm font-semibold text-slate-600 md:block">Admin</button>
            <button onClick={() => setView("Cart")} className="relative rounded-xl bg-indigo-600 p-3 text-white">
              <ShoppingCart size={19}/>
              <span className="absolute -right-2 -top-2 rounded-full bg-orange-500 px-2 py-0.5 text-xs">{count}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-8">
        {view === "Storefront" && <>
          <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-950 via-indigo-800 to-violet-700 p-8 text-white md:p-14">
            <div className="max-w-xl">
              <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold uppercase tracking-widest">The Marketplace Experience</span>
              <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">Everything you need, <span className="text-indigo-300">all in one place.</span></h1>
              <p className="mt-4 text-sm leading-6 text-indigo-100 md:text-base">Discover products from trusted independent sellers. Shop smarter with MarketSphere.</p>
              <button onClick={() => document.getElementById("products")?.scrollIntoView({behavior:"smooth"})} className="mt-7 rounded-xl bg-white px-6 py-3 font-bold text-indigo-900">Explore products →</button>
            </div>
          </section>

          <section className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["🚚","Free Delivery","On orders above ₹999"],
              ["🔒","Secure Checkout","Safe shopping experience"],
              ["🏪","Trusted Sellers","Quality marketplace"],
              ["↩️","Easy Returns","Simple return process"]
            ].map(x => <div key={x[1]} className="rounded-2xl border bg-white p-4"><div className="text-2xl">{x[0]}</div><p className="mt-2 text-sm font-bold">{x[1]}</p><p className="mt-1 text-xs text-slate-500">{x[2]}</p></div>)}
          </section>

          <section id="products" className="mt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><p className="text-sm font-semibold text-indigo-600">OUR COLLECTION</p><h2 className="mt-1 text-3xl font-extrabold">Explore products</h2></div>
              <span className="text-sm text-slate-500">{filtered.length} products available</span>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["All","Electronics","Fashion","Home","Beauty"].map(c =>
                <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-5 py-2 text-sm font-semibold ${category === c ? "bg-indigo-600 text-white" : "border bg-white text-slate-600 hover:border-indigo-400"}`}>{c}</button>
              )}
            </div>
            <div className="mt-5 md:hidden">
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..." className="w-full rounded-xl border bg-white p-3 outline-none"/>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {filtered.map(p => <article key={p.id} className="overflow-hidden rounded-2xl border bg-white transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative flex h-36 items-center justify-center bg-indigo-50 text-6xl md:h-48">{p.image}
                  <span className="absolute left-3 top-3 rounded-full bg-white px-2 py-1 text-xs font-bold text-indigo-700">SALE</span>
                  <button className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500"><Heart size={16}/></button>
                </div>
                <div className="p-3 md:p-4">
                  <p className="text-xs text-slate-500">{p.seller}</p>
                  <h3 className="mt-1 min-h-10 text-sm font-bold">{p.name}</h3>
                  <div className="mt-2 flex items-center gap-1 text-xs text-amber-500"><Star size={13} fill="currentColor"/>{p.rating}</div>
                  <div className="mt-3 flex items-center gap-2"><b className="text-lg">₹{p.price.toLocaleString("en-IN")}</b><del className="text-xs text-slate-400">₹{p.old}</del></div>
                  <button onClick={() => add(p.id)} className="mt-3 w-full rounded-xl bg-indigo-600 py-2.5 text-sm font-bold text-white hover:bg-indigo-400">Add to cart</button>
                </div>
              </article>)}
            </div>
            {filtered.length === 0 && <p className="py-12 text-center text-slate-500">No matching products found.</p>}
          </section>
        </>}

        {view === "Cart" && <section className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-extrabold">Shopping Cart</h1>
          <div className="mt-6 rounded-2xl border bg-white p-5">
            {catalog.filter(p => cart[p.id] > 0).map(p => <div key={p.id} className="flex items-center justify-between border-b py-4">
              <div><b>{p.name}</b><p className="text-sm text-slate-500">₹{p.price.toLocaleString("en-IN")}</p></div>
              <div className="flex items-center gap-3">
                <button onClick={() => setCart(old => ({...old,[p.id]:Math.max(0,(old[p.id]||0)-1)}))}><Minus size={16}/></button>
                {cart[p.id]}
                <button onClick={() => add(p.id)}><Plus size={16}/></button>
              </div>
            </div>)}
            {count === 0 && <p className="py-10 text-center text-slate-500">Your cart is empty.</p>}
            <div className="mt-5 flex justify-between text-lg font-extrabold"><span>Total</span><span>₹{total.toLocaleString("en-IN")}</span></div>
            <button disabled={!count} onClick={() => alert("Demo checkout: cart total ₹" + total)} className="mt-5 w-full rounded-xl bg-indigo-600 py-3 font-bold text-white disabled:opacity-40">Proceed to checkout</button>
          </div>
          <button onClick={() => setView("Storefront")} className="mt-4 text-sm font-semibold text-indigo-600">← Continue shopping</button>
        </section>}

        
        {view === "Seller" && <SellerDashboard />}

        {view === "Admin" && <section>
          <h1 className="text-3xl font-extrabold">Marketplace Admin</h1>
          <p className="mt-2 text-slate-500">Marketplace overview and performance.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[["Total Sales","₹4,85,000"],["Orders","1,248"],["Sellers","86"],["Products", "2,450"]].map(x=><div key={x[0]} className="rounded-2xl border bg-white p-6"><p className="text-sm text-slate-500">{x[0]}</p><h2 className="mt-2 text-2xl font-extrabold">{x[1]}</h2></div>)}
          </div>
          <div className="mt-6 rounded-2xl border bg-white p-6"><h2 className="font-bold">Marketplace activity</h2><p className="mt-4 text-sm text-slate-500">Marketplace overview dashboard with seller and order metrics.</p></div>
        </section>}
      </div>
      <footer className="mt-16 border-t bg-white px-5 py-8 text-center text-sm text-slate-500">© 2026 MarketSphere. Multi-vendor marketplace platform.</footer>
    </main>
  );
}
