import { useState, useEffect, useRef } from "react";

const PRODUCTS = [
  { id: 1, name: "Cavendish Bananas", category: "Bananas", price: 45, unit: "kg", rating: 4.9, reviews: 312, stock: 500, badge: "Bestseller", emoji: "🍌", desc: "Premium export-quality Cavendish bananas, perfectly ripened. Rich in potassium, naturally sweet and firm.", nutrition: { calories: 89, carbs: "23g", protein: "1.1g", fiber: "2.6g" } },
  { id: 2, name: "Alphonso Mangoes", category: "Mangoes", price: 180, unit: "kg", rating: 4.8, reviews: 198, stock: 120, badge: "Premium", emoji: "🥭", desc: "Authentic Alphonso mangoes, the king of fruits. Sourced directly from Ratnagiri farms.", nutrition: { calories: 60, carbs: "15g", protein: "0.8g", fiber: "1.6g" } },
  { id: 3, name: "Shimla Apples", category: "Apples", price: 130, unit: "kg", rating: 4.7, reviews: 145, stock: 80, badge: "Fresh", emoji: "🍎", desc: "Crisp, juicy Shimla apples from Himachal Pradesh. Hand-picked and naturally grown.", nutrition: { calories: 52, carbs: "14g", protein: "0.3g", fiber: "2.4g" } },
  { id: 4, name: "Fresh Tomatoes", category: "Vegetables", price: 30, unit: "kg", rating: 4.5, reviews: 89, stock: 200, badge: "Daily Fresh", emoji: "🍅", desc: "Farm-fresh tomatoes, rich in lycopene. Delivered directly from local farms every morning.", nutrition: { calories: 18, carbs: "3.9g", protein: "0.9g", fiber: "1.2g" } },
  { id: 5, name: "Baby Bananas", category: "Bananas", price: 65, unit: "dozen", rating: 4.8, reviews: 77, stock: 150, badge: "Special", emoji: "🍌", desc: "Tiny, sweet baby bananas. Perfect for kids and desserts. Naturally organic.", nutrition: { calories: 72, carbs: "18g", protein: "0.9g", fiber: "2.1g" } },
  { id: 6, name: "Green Grapes", category: "Seasonal Fruits", price: 90, unit: "kg", rating: 4.6, reviews: 103, stock: 60, badge: "In Season", emoji: "🍇", desc: "Seedless green grapes, sweet and crunchy. Freshly sourced from Maharashtra vineyards.", nutrition: { calories: 67, carbs: "17g", protein: "0.6g", fiber: "0.9g" } },
  { id: 7, name: "Cauliflower", category: "Vegetables", price: 40, unit: "piece", rating: 4.4, reviews: 56, stock: 90, badge: "", emoji: "🥦", desc: "Large, fresh cauliflower heads. Pesticide-free, directly from Mathura farms.", nutrition: { calories: 25, carbs: "5g", protein: "1.9g", fiber: "2g" } },
  { id: 8, name: "Watermelon", category: "Seasonal Fruits", price: 25, unit: "kg", rating: 4.7, reviews: 212, stock: 40, badge: "Summer Hit", emoji: "🍉", desc: "Juicy, sweet watermelons. Over 90% water content – perfect summer hydration.", nutrition: { calories: 30, carbs: "7.6g", protein: "0.6g", fiber: "0.4g" } },
  { id: 9, name: "Banana Carton (Wholesale)", category: "Bananas", price: 850, unit: "carton (20kg)", rating: 4.9, reviews: 430, stock: 1000, badge: "Wholesale", emoji: "📦", desc: "Export-grade Cavendish banana cartons. Ideal for retailers, hotels & exporters.", nutrition: { calories: 89, carbs: "23g", protein: "1.1g", fiber: "2.6g" } },
  { id: 10, name: "Mixed Fruit Basket", category: "Seasonal Fruits", price: 350, unit: "basket", rating: 4.8, reviews: 88, stock: 30, badge: "Gift", emoji: "🧺", desc: "Curated premium fruit basket with seasonal assortment. Perfect for gifting.", nutrition: { calories: 65, carbs: "16g", protein: "0.8g", fiber: "2g" } },
  { id: 11, name: "Potatoes", category: "Vegetables", price: 22, unit: "kg", rating: 4.3, reviews: 167, stock: 500, badge: "", emoji: "🥔", desc: "Farm-fresh potatoes from Agra belt. Clean, sorted, and ready to cook.", nutrition: { calories: 77, carbs: "17g", protein: "2g", fiber: "2.2g" } },
  { id: 12, name: "Red Bananas", category: "Bananas", price: 85, unit: "kg", rating: 4.7, reviews: 64, stock: 45, badge: "Rare", emoji: "🍌", desc: "Exotic red bananas, sweeter than regular variety. A unique tropical delight.", nutrition: { calories: 90, carbs: "23g", protein: "1.3g", fiber: "3.1g" } },
];

const CATEGORIES = ["All", "Bananas", "Mangoes", "Apples", "Vegetables", "Seasonal Fruits"];

const TESTIMONIALS = [
  { name: "Ramesh Gupta", role: "Retailer, Delhi", text: "Chandra Enterprises has been our go-to for banana supply for 3 years. Quality is export-grade and delivery never fails.", avatar: "RG", stars: 5 },
  { name: "Sunita Sharma", role: "Home Customer, Mathura", text: "Fresh fruits delivered right at my door! The Alphonso mangoes were absolutely divine. Highly recommended!", avatar: "SS", stars: 5 },
  { name: "Vikram Hotels", role: "Hospitality, Agra", text: "We source all our fresh produce from Chandra Enterprises. Consistent quality and great B2B pricing for bulk orders.", avatar: "VH", stars: 5 },
  { name: "Priya Mehta", role: "Restaurant Owner, Vrindavan", text: "The vegetable quality is outstanding. Fresh every morning, zero compromise. Our kitchen team loves it!", avatar: "PM", stars: 5 },
];

const STATS = [
  { label: "Happy Customers", value: 15000, suffix: "+" },
  { label: "Products Available", value: 200, suffix: "+" },
  { label: "Cities Served", value: 25, suffix: "+" },
  { label: "Years of Trust", value: 12, suffix: "+" },
];

function StarRating({ rating, size = 14 }) {
  return (
    <span style={{ display: "inline-flex", gap: 1 }}>
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? "#f59e0b" : "#d1d5db", fontSize: size }}>★</span>
      ))}
    </span>
  );
}

function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = target / 60;
        const interval = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(interval); }
          else setCount(Math.floor(start));
        }, 25);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

function Toast({ message, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 2500); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, background: "#16a34a", color: "#fff", padding: "12px 20px", borderRadius: 12, fontWeight: 600, fontSize: 14, zIndex: 9999, boxShadow: "0 4px 20px rgba(0,0,0,0.2)", animation: "slideUp 0.3s ease" }}>
      ✓ {message}
    </div>
  );
}

export default function ChandraEnterprises() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [toast, setToast] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginTab, setLoginTab] = useState("login");
  const [qty, setQty] = useState(1);
  const [sortBy, setSortBy] = useState("popular");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [trackId, setTrackId] = useState("");
  const [trackResult, setTrackResult] = useState(null);

  const heroSlides = [
    { emoji: "🍌", title: "Fresh From Farms", sub: "To Your Doorstep", color: "#fef3c7", accent: "#f59e0b", tag: "Premium Cavendish Bananas" },
    { emoji: "🥭", title: "King of Fruits", sub: "Alphonso Mangoes Arrived", color: "#fef9ee", accent: "#f97316", tag: "Seasonal & Limited" },
    { emoji: "🍎", title: "Farm-Fresh Harvest", sub: "Premium Vegetables & Fruits", color: "#f0fdf4", accent: "#16a34a", tag: "Daily Fresh Delivery" },
  ];

  useEffect(() => {
    const t = setInterval(() => setHeroSlide(s => (s + 1) % heroSlides.length), 4000);
    return () => clearInterval(t);
  }, []);

  const showToast = (msg) => setToast(msg);

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + quantity } : i);
      return [...prev, { ...product, qty: quantity }];
    });
    showToast(`${product.name} added to cart!`);
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const has = prev.find(i => i.id === product.id);
      if (has) { showToast("Removed from wishlist"); return prev.filter(i => i.id !== product.id); }
      showToast("Added to wishlist ♥"); return [...prev, product];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(i => i.id !== id));
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const filteredProducts = PRODUCTS
    .filter(p => selectedCategory === "All" || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => sortBy === "popular" ? b.reviews - a.reviews : sortBy === "price-low" ? a.price - b.price : sortBy === "price-high" ? b.price - a.price : b.rating - a.rating);

  const bg = darkMode ? "#0f172a" : "#ffffff";
  const textPrimary = darkMode ? "#f8fafc" : "#111827";
  const textSecondary = darkMode ? "#94a3b8" : "#6b7280";
  const surface = darkMode ? "#1e293b" : "#f8fafc";
  const border = darkMode ? "#334155" : "#e5e7eb";
  const cardBg = darkMode ? "#1e293b" : "#ffffff";

  const navLinks = [
    { id: "home", label: "Home" }, { id: "shop", label: "Shop" },
    { id: "wholesale", label: "Wholesale" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }
  ];

  const nav = (
    <nav style={{ background: darkMode ? "#0f172a" : "#fff", borderBottom: `1px solid ${border}`, position: "sticky", top: 0, zIndex: 100, transition: "all 0.3s" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => setPage("home")}>
          <span style={{ fontSize: 28 }}>🍌</span>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, color: "#16a34a", letterSpacing: -0.5 }}>Chandra</div>
            <div style={{ fontWeight: 600, fontSize: 11, color: textSecondary, marginTop: -2, letterSpacing: 1.5, textTransform: "uppercase" }}>Enterprises</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {navLinks.map(l => (
            <button key={l.id} onClick={() => { setPage(l.id); setMenuOpen(false); }}
              style={{ background: page === l.id ? "#16a34a" : "transparent", color: page === l.id ? "#fff" : textSecondary, border: "none", borderRadius: 8, padding: "7px 14px", fontWeight: 600, fontSize: 14, cursor: "pointer", transition: "all 0.2s", display: window.innerWidth < 700 ? "none" : "block" }}>
              {l.label}
            </button>
          ))}
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginLeft: 8 }}>
            <button onClick={() => setDarkMode(d => !d)} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 16 }}>{darkMode ? "☀️" : "🌙"}</button>
            <button onClick={() => setWishlistOpen(true)} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 8, padding: "6px 10px", cursor: "pointer", fontSize: 16, position: "relative" }}>
              ♥ {wishlist.length > 0 && <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "#fff", borderRadius: "50%", width: 16, height: 16, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{wishlist.length}</span>}
            </button>
            <button onClick={() => setCartOpen(true)} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "6px 14px", cursor: "pointer", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, position: "relative" }}>
              🛒 Cart {cartCount > 0 && <span style={{ background: "#fbbf24", color: "#000", borderRadius: 20, padding: "1px 7px", fontSize: 12, fontWeight: 700 }}>{cartCount}</span>}
            </button>
            <button onClick={() => setShowLogin(true)} style={{ background: "transparent", border: `1px solid ${border}`, borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13, fontWeight: 600, color: textPrimary }}>Login</button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div style={{ background: cardBg, padding: "12px 20px", borderTop: `1px solid ${border}`, display: "flex", flexDirection: "column", gap: 4 }}>
          {navLinks.map(l => <button key={l.id} onClick={() => { setPage(l.id); setMenuOpen(false); }} style={{ background: "none", border: "none", textAlign: "left", padding: "10px 0", fontWeight: 600, color: page === l.id ? "#16a34a" : textPrimary, cursor: "pointer", fontSize: 15 }}>{l.label}</button>)}
        </div>
      )}
    </nav>
  );

  const footer = (
    <footer style={{ background: darkMode ? "#020617" : "#0f172a", color: "#e2e8f0", marginTop: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 20px 30px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 40, marginBottom: 50 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <span style={{ fontSize: 28 }}>🍌</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 20, color: "#4ade80" }}>Chandra Enterprises</div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 2 }}>Farm Fresh · Since 2012</div>
              </div>
            </div>
            <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>Premium quality fruits, vegetables and grocery products. Sourced directly from farms to your doorstep.</p>
            <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
              {["WhatsApp", "Instagram", "Facebook"].map(s => (
                <button key={s} style={{ background: "#1e293b", color: "#94a3b8", border: "1px solid #334155", borderRadius: 8, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>{s}</button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: "#f1f5f9" }}>Quick Links</div>
            {["Home", "Shop", "Wholesale", "About Us", "Contact", "Track Order"].map(l => (
              <div key={l} style={{ color: "#94a3b8", fontSize: 14, marginBottom: 10, cursor: "pointer" }} onClick={() => setPage(l.toLowerCase().replace(" ", "").replace("us","").replace("order",""))}>{l}</div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: "#f1f5f9" }}>Contact Info</div>
            {[
              { icon: "📍", text: "Nohjheel, Mathura, Uttar Pradesh" },
              { icon: "📞", text: "+91 98765 43210" },
              { icon: "📧", text: "info@chandraenterprises.in" },
              { icon: "⏰", text: "Mon–Sat: 8AM – 8PM" }
            ].map(c => (
              <div key={c.icon} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
                <span>{c.icon}</span>
                <span style={{ color: "#94a3b8", fontSize: 14 }}>{c.text}</span>
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 16, color: "#f1f5f9" }}>Newsletter</div>
            <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 12 }}>Get offers and updates directly in your inbox.</p>
            <div style={{ display: "flex", gap: 8, flexDirection: "column" }}>
              <input placeholder="Your email address" style={{ background: "#1e293b", border: "1px solid #334155", borderRadius: 8, padding: "10px 14px", color: "#f1f5f9", fontSize: 14, outline: "none" }} />
              <button onClick={() => showToast("Subscribed! Thank you.")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Subscribe</button>
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid #1e293b", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <span style={{ color: "#64748b", fontSize: 13 }}>© 2025 Chandra Enterprises. All rights reserved.</span>
          <span style={{ color: "#64748b", fontSize: 13 }}>🔒 Secure Payments · 🚚 Free Delivery Above ₹500</span>
        </div>
      </div>
    </footer>
  );

  // ── HOME PAGE ──
  const homePage = (
    <div>
      {/* Hero */}
      <div style={{ background: heroSlides[heroSlide].color, transition: "background 0.8s ease", padding: "80px 20px", minHeight: 500, display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center", width: "100%" }}>
          <div>
            <div style={{ background: heroSlides[heroSlide].accent, color: "#fff", display: "inline-block", padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 700, marginBottom: 20 }}>{heroSlides[heroSlide].tag}</div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 58px)", fontWeight: 900, color: "#0f172a", lineHeight: 1.1, marginBottom: 12, letterSpacing: -1 }}>
              Fresh From Farms<br /><span style={{ color: heroSlides[heroSlide].accent }}>To Your Doorstep</span>
            </h1>
            <p style={{ fontSize: 18, color: "#475569", marginBottom: 32, maxWidth: 420, lineHeight: 1.6 }}>
              Premium Quality Fruits & Grocery Products at Wholesale and Retail Prices
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button onClick={() => setPage("shop")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Shop Now →</button>
              <button onClick={() => setPage("wholesale")} style={{ background: "transparent", color: "#0f172a", border: "2px solid #0f172a", borderRadius: 12, padding: "14px 28px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Bulk Orders</button>
            </div>
            <div style={{ display: "flex", gap: 24, marginTop: 32 }}>
              {["✅ Farm Direct", "🚚 Fast Delivery", "🌿 100% Fresh"].map(f => <span key={f} style={{ fontSize: 13, fontWeight: 600, color: "#475569" }}>{f}</span>)}
            </div>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "clamp(100px, 15vw, 180px)", animation: "bounce 2s infinite", display: "block" }}>{heroSlides[heroSlide].emoji}</div>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {heroSlides.map((_, i) => <div key={i} onClick={() => setHeroSlide(i)} style={{ width: i === heroSlide ? 24 : 8, height: 8, borderRadius: 4, background: i === heroSlide ? "#16a34a" : "#d1d5db", cursor: "pointer", transition: "all 0.3s" }} />)}
        </div>
      </div>

      {/* Stats */}
      <div style={{ background: "#16a34a", padding: "40px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20, textAlign: "center" }}>
          {STATS.map(s => (
            <div key={s.label}>
              <div style={{ fontSize: 36, fontWeight: 900, color: "#fff" }}><AnimatedCounter target={s.value} suffix={s.suffix} /></div>
              <div style={{ color: "#bbf7d0", fontSize: 14, fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "70px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: textPrimary }}>Shop by Category</h2>
          <p style={{ color: textSecondary, fontSize: 16 }}>Fresh produce organized just for you</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
          {[
            { emoji: "🍌", label: "Bananas", count: "12+ varieties", color: "#fef3c7", border: "#fde68a" },
            { emoji: "🥭", label: "Mangoes", count: "6+ varieties", color: "#fff7ed", border: "#fed7aa" },
            { emoji: "🍎", label: "Apples", count: "8+ varieties", color: "#fef2f2", border: "#fecaca" },
            { emoji: "🥦", label: "Vegetables", count: "30+ types", color: "#f0fdf4", border: "#bbf7d0" },
            { emoji: "🍇", label: "Seasonal", count: "Fresh daily", color: "#f5f3ff", border: "#ddd6fe" },
            { emoji: "📦", label: "Wholesale", count: "Bulk supply", color: "#f0f9ff", border: "#bae6fd" },
          ].map(c => (
            <div key={c.label} onClick={() => { setPage("shop"); setSelectedCategory(c.label === "Seasonal" ? "Seasonal Fruits" : c.label === "Wholesale" ? "Bananas" : c.label); }}
              style={{ background: c.color, border: `1.5px solid ${c.border}`, borderRadius: 16, padding: "24px 16px", textAlign: "center", cursor: "pointer", transition: "transform 0.2s" }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>{c.emoji}</div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "#0f172a" }}>{c.label}</div>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 4 }}>{c.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Products */}
      <div style={{ background: surface, padding: "70px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 40, flexWrap: "wrap", gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 36, fontWeight: 800, color: textPrimary, margin: 0 }}>Featured Products</h2>
              <p style={{ color: textSecondary, fontSize: 15, marginTop: 6 }}>Our bestsellers, fresh from farms</p>
            </div>
            <button onClick={() => setPage("shop")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>View All →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
            {PRODUCTS.slice(0, 8).map(p => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div style={{ padding: "70px 20px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: 36, fontWeight: 800, color: textPrimary }}>Why Choose Chandra Enterprises?</h2>
          <p style={{ color: textSecondary, fontSize: 16, maxWidth: 500, margin: "10px auto 0" }}>Trusted by thousands of families and businesses across Uttar Pradesh</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 24 }}>
          {[
            { icon: "🌱", title: "Farm Direct Sourcing", text: "We source directly from certified farms. No middlemen, fresher produce, better prices for you." },
            { icon: "🏅", title: "Export Quality", text: "Our Cavendish bananas meet international export standards. Premium grade guaranteed every time." },
            { icon: "🚛", title: "Same Day Delivery", text: "Order before 10AM and get delivery the same day across Mathura and nearby regions." },
            { icon: "🔬", title: "Quality Tested", text: "Every batch is tested for freshness, size, and quality before dispatch to your doorstep." },
            { icon: "💰", title: "Wholesale Pricing", text: "Industry-leading B2B pricing for retailers, hotels, and bulk buyers with flexible credit terms." },
            { icon: "♻️", title: "Eco Packaging", text: "We use sustainable packaging materials to minimize our environmental footprint." },
          ].map(f => (
            <div key={f.title} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: "28px 24px", transition: "transform 0.2s" }}
              onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
              onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: 17, color: textPrimary, marginBottom: 8 }}>{f.title}</h3>
              <p style={{ color: textSecondary, fontSize: 14, lineHeight: 1.6, margin: 0 }}>{f.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Wholesale Banner */}
      <div style={{ background: "linear-gradient(135deg, #14532d 0%, #166534 50%, #15803d 100%)", margin: "0 20px 40px", borderRadius: 24, padding: "60px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
        <div>
          <div style={{ color: "#4ade80", fontWeight: 700, fontSize: 13, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>For Businesses & Retailers</div>
          <h2 style={{ color: "#fff", fontSize: 32, fontWeight: 900, margin: "0 0 12px", letterSpacing: -0.5 }}>Wholesale & Bulk Supply</h2>
          <p style={{ color: "#bbf7d0", fontSize: 16, maxWidth: 480, margin: "0 0 24px", lineHeight: 1.6 }}>Supply banana cartons to retailers, supermarkets, hotels and exporters. Minimum order: 1 carton (20kg). Competitive B2B pricing available.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button onClick={() => setPage("wholesale")} style={{ background: "#fff", color: "#15803d", border: "none", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>Get Bulk Quote →</button>
            <button onClick={() => showToast("WhatsApp order link copied!")} style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.5)", borderRadius: 10, padding: "12px 24px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>📱 WhatsApp Order</button>
          </div>
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 80 }}>📦</div>
          <div style={{ color: "#4ade80", fontWeight: 800, fontSize: 24 }}>₹850/carton</div>
          <div style={{ color: "#bbf7d0", fontSize: 13 }}>20kg Export Grade</div>
        </div>
      </div>

      {/* Testimonials */}
      <div style={{ padding: "70px 20px", background: surface }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: 36, fontWeight: 800, color: textPrimary }}>What Our Customers Say</h2>
            <p style={{ color: textSecondary, fontSize: 16 }}>Real reviews from real customers</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 24 }}>
                <StarRating rating={t.stars} size={16} />
                <p style={{ color: textSecondary, fontSize: 14, lineHeight: 1.7, margin: "14px 0" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "#16a34a", fontSize: 13 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: textPrimary }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: textSecondary }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  function ProductCard({ p }) {
    const inWish = wishlist.find(i => i.id === p.id);
    return (
      <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
        onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.1)"; }}
        onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
        <div onClick={() => { setSelectedProduct(p); setPage("product"); setQty(1); }} style={{ position: "relative", background: "#f8fafc", padding: "30px 20px", textAlign: "center", minHeight: 160, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 72 }}>{p.emoji}</span>
          {p.badge && <div style={{ position: "absolute", top: 10, left: 10, background: p.badge === "Bestseller" ? "#16a34a" : p.badge === "Premium" ? "#f97316" : p.badge === "Wholesale" ? "#3b82f6" : "#f59e0b", color: "#fff", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{p.badge}</div>}
          <button onClick={e => { e.stopPropagation(); toggleWishlist(p); }} style={{ position: "absolute", top: 10, right: 10, background: inWish ? "#fef2f2" : "#fff", border: `1px solid ${inWish ? "#fecaca" : "#e5e7eb"}`, borderRadius: "50%", width: 32, height: 32, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: 16, color: inWish ? "#ef4444" : "#9ca3af" }}>♥</button>
        </div>
        <div style={{ padding: "16px 16px 20px" }}>
          <div style={{ fontSize: 11, color: "#16a34a", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>{p.category}</div>
          <div style={{ fontWeight: 700, fontSize: 15, color: textPrimary, marginBottom: 6, cursor: "pointer" }} onClick={() => { setSelectedProduct(p); setPage("product"); setQty(1); }}>{p.name}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
            <StarRating rating={p.rating} />
            <span style={{ fontSize: 12, color: textSecondary }}>({p.reviews})</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#16a34a" }}>₹{p.price}</span>
              <span style={{ fontSize: 12, color: textSecondary }}>/{p.unit}</span>
            </div>
            <button onClick={() => addToCart(p)} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Cart</button>
          </div>
          {p.stock < 100 && <div style={{ fontSize: 11, color: "#f59e0b", marginTop: 6 }}>⚠ Only {p.stock} units left</div>}
        </div>
      </div>
    );
  }

  // ── SHOP PAGE ──
  const shopPage = (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 20px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, color: textPrimary, marginBottom: 6 }}>Our Products</h1>
        <p style={{ color: textSecondary, fontSize: 15 }}>Fresh from farms · Updated daily</p>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
        <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="🔍 Search products..." style={{ flex: 1, minWidth: 220, padding: "10px 16px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none" }} />
        <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={{ padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, cursor: "pointer" }}>
          <option value="popular">Most Popular</option>
          <option value="rating">Top Rated</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>
      <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
        {CATEGORIES.map(c => (
          <button key={c} onClick={() => setSelectedCategory(c)}
            style={{ background: selectedCategory === c ? "#16a34a" : cardBg, color: selectedCategory === c ? "#fff" : textSecondary, border: `1px solid ${selectedCategory === c ? "#16a34a" : border}`, borderRadius: 24, padding: "7px 18px", fontWeight: 600, fontSize: 13, cursor: "pointer", transition: "all 0.2s" }}>
            {c}
          </button>
        ))}
      </div>
      <div style={{ color: textSecondary, fontSize: 13, marginBottom: 20 }}>{filteredProducts.length} products found</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 20 }}>
        {filteredProducts.map(p => <ProductCard key={p.id} p={p} />)}
      </div>
      {filteredProducts.length === 0 && (
        <div style={{ textAlign: "center", padding: "80px 20px", color: textSecondary }}>
          <div style={{ fontSize: 60, marginBottom: 16 }}>🔍</div>
          <div style={{ fontSize: 18, fontWeight: 600 }}>No products found</div>
          <div style={{ fontSize: 14, marginTop: 6 }}>Try adjusting your search or filters</div>
        </div>
      )}
    </div>
  );

  // ── PRODUCT DETAIL PAGE ──
  const productPage = selectedProduct && (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px" }}>
      <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", color: "#16a34a", fontWeight: 700, cursor: "pointer", fontSize: 14, marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}>← Back to Shop</button>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start" }}>
        <div>
          <div style={{ background: "#f8fafc", borderRadius: 20, padding: 48, textAlign: "center", border: `1px solid ${border}`, marginBottom: 16 }}>
            <span style={{ fontSize: 120 }}>{selectedProduct.emoji}</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {[selectedProduct.emoji, "📦", "🌿"].map((e, i) => (
              <div key={i} style={{ background: "#f8fafc", border: `1px solid ${border}`, borderRadius: 10, padding: "10px 16px", fontSize: 24, cursor: "pointer" }}>{e}</div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: "#16a34a", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 8 }}>{selectedProduct.category}</div>
          <h1 style={{ fontSize: 30, fontWeight: 800, color: textPrimary, marginBottom: 12 }}>{selectedProduct.name}</h1>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <StarRating rating={selectedProduct.rating} size={18} />
            <span style={{ fontWeight: 600, color: textPrimary }}>{selectedProduct.rating}</span>
            <span style={{ color: textSecondary, fontSize: 14 }}>({selectedProduct.reviews} reviews)</span>
            <span style={{ color: selectedProduct.stock > 200 ? "#16a34a" : "#f59e0b", fontSize: 13, fontWeight: 600 }}>{selectedProduct.stock > 200 ? "✓ In Stock" : `⚠ Only ${selectedProduct.stock} left`}</span>
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: "#16a34a", marginBottom: 6 }}>₹{selectedProduct.price} <span style={{ fontSize: 16, color: textSecondary, fontWeight: 400 }}>/ {selectedProduct.unit}</span></div>
          <p style={{ color: textSecondary, fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>{selectedProduct.desc}</p>

          <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: 20, marginBottom: 24 }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#15803d", marginBottom: 12 }}>Nutritional Info (per 100g)</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {Object.entries(selectedProduct.nutrition).map(([k, v]) => (
                <div key={k} style={{ textAlign: "center" }}>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "#16a34a" }}>{v}</div>
                  <div style={{ fontSize: 11, color: "#6b7280", textTransform: "capitalize" }}>{k}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
            <span style={{ fontWeight: 600, color: textPrimary }}>Quantity:</span>
            <div style={{ display: "flex", alignItems: "center", gap: 10, border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden" }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: "8px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 18, color: textPrimary }}>−</button>
              <span style={{ fontWeight: 700, fontSize: 16, minWidth: 32, textAlign: "center", color: textPrimary }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} style={{ padding: "8px 16px", background: "none", border: "none", cursor: "pointer", fontSize: 18, color: textPrimary }}>+</button>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, marginBottom: 28 }}>
            <button onClick={() => { addToCart(selectedProduct, qty); }} style={{ flex: 1, background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "14px 20px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>🛒 Add to Cart</button>
            <button onClick={() => { addToCart(selectedProduct, qty); showToast("Proceeding to checkout..."); }} style={{ flex: 1, background: "#f97316", color: "#fff", border: "none", borderRadius: 12, padding: "14px 20px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>⚡ Buy Now</button>
          </div>

          <div style={{ background: surface, borderRadius: 12, padding: 16, display: "flex", gap: 20 }}>
            {[{ icon: "🚚", text: "Free delivery above ₹500" }, { icon: "🔒", text: "Secure payment" }, { icon: "♻️", text: "Easy returns" }].map(i => (
              <div key={i.icon} style={{ textAlign: "center", flex: 1 }}>
                <div style={{ fontSize: 24, marginBottom: 4 }}>{i.icon}</div>
                <div style={{ fontSize: 11, color: textSecondary, fontWeight: 600 }}>{i.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // ── ABOUT PAGE ──
  const aboutPage = (
    <div>
      <div style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", padding: "80px 20px", textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🌿</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: "#0f172a", marginBottom: 16 }}>About Chandra Enterprises</h1>
        <p style={{ fontSize: 18, color: "#475569", maxWidth: 600, margin: "0 auto", lineHeight: 1.7 }}>A trusted name in farm-fresh produce since 2012. Rooted in Mathura, growing across India.</p>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "70px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center", marginBottom: 80 }}>
          <div>
            <div style={{ fontSize: 13, color: "#16a34a", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12 }}>Our Story</div>
            <h2 style={{ fontSize: 30, fontWeight: 800, color: textPrimary, marginBottom: 20 }}>Farm Fresh, Family Values</h2>
            <p style={{ color: textSecondary, lineHeight: 1.8, marginBottom: 16 }}>Founded in 2012 by the Chandra family in Nohjheel, Mathura, Chandra Enterprises began as a small banana trading business serving local retailers. Over 12 years, we've grown into a leading wholesale and retail fresh produce company, trusted by over 15,000 customers.</p>
            <p style={{ color: textSecondary, lineHeight: 1.8, marginBottom: 16 }}>We specialize in premium Cavendish bananas, sourced directly from certified farms in Andhra Pradesh, Karnataka, and Maharashtra. Our strict quality control ensures every carton meets export standards.</p>
            <p style={{ color: textSecondary, lineHeight: 1.8 }}>Today, we supply to supermarkets, hotels, restaurants, and exporters across Uttar Pradesh and Delhi NCR, while continuing to serve our loyal local customers.</p>
          </div>
          <div style={{ background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 24, padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 80, marginBottom: 20 }}>🏆</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              {[{ v: "12+", l: "Years" }, { v: "15K+", l: "Customers" }, { v: "25+", l: "Cities" }, { v: "200+", l: "Products" }].map(s => (
                <div key={s.l} style={{ background: "rgba(255,255,255,0.7)", borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: "#16a34a" }}>{s.v}</div>
                  <div style={{ fontSize: 13, color: "#64748b" }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ background: surface, borderRadius: 20, padding: 48, marginBottom: 60 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: "#16a34a", marginBottom: 16 }}>🎯 Our Mission</h3>
              <p style={{ color: textSecondary, lineHeight: 1.8 }}>To provide the freshest, highest-quality produce from farms to homes and businesses, ensuring food security, fair farmer prices, and customer satisfaction.</p>
            </div>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 800, color: "#16a34a", marginBottom: 16 }}>🌟 Our Vision</h3>
              <p style={{ color: textSecondary, lineHeight: 1.8 }}>To become India's most trusted name in farm-to-table fresh produce, expanding across 100+ cities while empowering local farmers and reducing food waste.</p>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: 28, fontWeight: 800, color: textPrimary, textAlign: "center", marginBottom: 32 }}>Quality Assurance Process</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
          {["Farm Selection", "Harvesting", "Grading & Sorting", "Quality Testing", "Packaging", "Delivery"].map((s, i) => (
            <div key={s} style={{ textAlign: "center", padding: 24, background: cardBg, border: `1px solid ${border}`, borderRadius: 16 }}>
              <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#16a34a", color: "#fff", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 14px" }}>{i + 1}</div>
              <div style={{ fontWeight: 700, color: textPrimary }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── WHOLESALE PAGE ──
  const [wholesaleForm, setWholesaleForm] = useState({ name: "", company: "", phone: "", email: "", product: "Cavendish Bananas", quantity: "", message: "" });
  const wholesalePage = (
    <div>
      <div style={{ background: "linear-gradient(135deg, #14532d, #166534)", padding: "80px 20px", textAlign: "center", color: "#fff" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>📦</div>
        <h1 style={{ fontSize: 40, fontWeight: 900, marginBottom: 14 }}>Wholesale & Bulk Orders</h1>
        <p style={{ fontSize: 17, color: "#bbf7d0", maxWidth: 550, margin: "0 auto" }}>Premium farm produce for retailers, supermarkets, hotels, and exporters. Competitive B2B pricing with reliable supply.</p>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 20, marginBottom: 60 }}>
          {[
            { icon: "🍌", title: "Cavendish Bananas", detail: "₹850/carton (20kg)", info: "Export-grade, size 120-150mm" },
            { icon: "🥭", title: "Alphonso Mangoes", detail: "₹3,200/box (10kg)", info: "GI certified, Ratnagiri source" },
            { icon: "🍎", title: "Shimla Apples", detail: "₹2,400/carton (18kg)", info: "Hand-picked, Himachal source" },
            { icon: "🥦", title: "Mixed Vegetables", detail: "Custom pricing", info: "Daily fresh, bulk sourced" },
          ].map(p => (
            <div key={p.title} style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 16, padding: 24, textAlign: "center" }}>
              <div style={{ fontSize: 44, marginBottom: 12 }}>{p.icon}</div>
              <div style={{ fontWeight: 700, fontSize: 16, color: textPrimary, marginBottom: 6 }}>{p.title}</div>
              <div style={{ fontWeight: 800, color: "#16a34a", fontSize: 18, marginBottom: 4 }}>{p.detail}</div>
              <div style={{ fontSize: 12, color: textSecondary }}>{p.info}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: textPrimary, marginBottom: 10 }}>Get a Bulk Quote</h2>
            <p style={{ color: textSecondary, marginBottom: 28 }}>Fill in your requirement and our team will contact you within 2 hours.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { key: "name", label: "Full Name", placeholder: "Your name" },
                { key: "company", label: "Company / Business Name", placeholder: "Company name" },
                { key: "phone", label: "Phone Number", placeholder: "+91 XXXXX XXXXX" },
                { key: "email", label: "Email Address", placeholder: "email@company.com" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>{f.label}</label>
                  <input value={wholesaleForm[f.key]} onChange={e => setWholesaleForm(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder}
                    style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>Product Required</label>
                <select value={wholesaleForm.product} onChange={e => setWholesaleForm(prev => ({ ...prev, product: e.target.value }))} style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary }}>
                  {["Cavendish Bananas", "Alphonso Mangoes", "Apples", "Vegetables", "Mixed Basket", "Other"].map(o => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>Estimated Quantity</label>
                <input value={wholesaleForm.quantity} onChange={e => setWholesaleForm(prev => ({ ...prev, quantity: e.target.value }))} placeholder="e.g. 100 cartons/month"
                  style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none", boxSizing: "border-box" }} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>Additional Notes</label>
                <textarea value={wholesaleForm.message} onChange={e => setWholesaleForm(prev => ({ ...prev, message: e.target.value }))} rows={4} placeholder="Delivery schedule, quality requirements, etc."
                  style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </div>
              <button onClick={() => { showToast("Enquiry submitted! We'll call you shortly."); setWholesaleForm({ name: "", company: "", phone: "", email: "", product: "Cavendish Bananas", quantity: "", message: "" }); }}
                style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
                Submit Bulk Enquiry →
              </button>
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: textPrimary, marginBottom: 20 }}>Business Partnership Benefits</h3>
            {[
              { icon: "💰", t: "Competitive B2B Pricing", d: "Up to 30% lower than market rates for regular bulk buyers." },
              { icon: "🤝", t: "Dedicated Account Manager", d: "A single point of contact for all your procurement needs." },
              { icon: "📅", t: "Flexible Credit Terms", d: "7-30 day credit terms available for established businesses." },
              { icon: "🚛", t: "Logistics Support", d: "We arrange transportation to your warehouse or doorstep." },
              { icon: "📊", t: "Demand Forecasting", d: "We help you plan inventory with seasonal availability data." },
              { icon: "🌍", t: "Export Documentation", d: "Complete export-grade packaging and phytosanitary support." },
            ].map(b => (
              <div key={b.t} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
                <div style={{ fontSize: 28, flexShrink: 0 }}>{b.icon}</div>
                <div>
                  <div style={{ fontWeight: 700, color: textPrimary, marginBottom: 4 }}>{b.t}</div>
                  <div style={{ color: textSecondary, fontSize: 14, lineHeight: 1.6 }}>{b.d}</div>
                </div>
              </div>
            ))}
            <div style={{ background: "#f0fdf4", border: "2px solid #16a34a", borderRadius: 12, padding: 20, marginTop: 10 }}>
              <div style={{ fontWeight: 700, color: "#16a34a", marginBottom: 8 }}>📱 Quick WhatsApp Order</div>
              <p style={{ color: "#475569", fontSize: 14, margin: "0 0 12px" }}>For quick orders, message us directly on WhatsApp.</p>
              <button onClick={() => showToast("WhatsApp chat opened!")} style={{ background: "#25d366", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontWeight: 700, cursor: "pointer" }}>💬 Chat on WhatsApp</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // ── CONTACT PAGE ──
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const contactPage = (
    <div>
      <div style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", padding: "80px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: 40, fontWeight: 900, color: "#0f172a", marginBottom: 12 }}>Get in Touch</h1>
        <p style={{ fontSize: 17, color: "#475569", maxWidth: 500, margin: "0 auto" }}>We're here to help. Reach us any time — we'd love to hear from you.</p>
      </div>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 }}>
          <div>
            <h2 style={{ fontSize: 26, fontWeight: 800, color: textPrimary, marginBottom: 8 }}>Send a Message</h2>
            <p style={{ color: textSecondary, marginBottom: 28 }}>We respond within 2 hours on business days.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { key: "name", label: "Full Name", placeholder: "Your full name" },
                { key: "email", label: "Email", placeholder: "email@example.com" },
                { key: "phone", label: "Phone", placeholder: "+91 XXXXX XXXXX" },
                { key: "subject", label: "Subject", placeholder: "What's this about?" },
              ].map(f => (
                <div key={f.key}>
                  <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>{f.label}</label>
                  <input value={contactForm[f.key]} onChange={e => setContactForm(prev => ({ ...prev, [f.key]: e.target.value }))} placeholder={f.placeholder}
                    style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none", boxSizing: "border-box" }} />
                </div>
              ))}
              <div>
                <label style={{ display: "block", fontWeight: 600, fontSize: 13, color: textSecondary, marginBottom: 6 }}>Message</label>
                <textarea value={contactForm.message} onChange={e => setContactForm(prev => ({ ...prev, message: e.target.value }))} rows={5} placeholder="Your message here..."
                  style={{ width: "100%", padding: "10px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: cardBg, color: textPrimary, outline: "none", resize: "vertical", boxSizing: "border-box" }} />
              </div>
              <button onClick={() => { showToast("Message sent! We'll get back to you soon."); setContactForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>
                Send Message →
              </button>
            </div>
          </div>
          <div>
            <div style={{ background: cardBg, border: `1px solid ${border}`, borderRadius: 20, padding: 32, marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: textPrimary, marginBottom: 24 }}>Contact Information</h3>
              {[
                { icon: "📍", label: "Address", value: "Nohjheel, Mathura, Uttar Pradesh – 281001" },
                { icon: "📞", label: "Phone", value: "+91 98765 43210" },
                { icon: "📱", label: "WhatsApp", value: "+91 98765 43210" },
                { icon: "📧", label: "Email", value: "info@chandraenterprises.in" },
                { icon: "⏰", label: "Business Hours", value: "Mon–Sat: 8:00 AM – 8:00 PM" },
              ].map(c => (
                <div key={c.label} style={{ display: "flex", gap: 14, marginBottom: 20 }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{c.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: textSecondary, marginBottom: 2 }}>{c.label}</div>
                    <div style={{ fontWeight: 600, color: textPrimary, fontSize: 14 }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ background: "#f0fdf4", borderRadius: 20, overflow: "hidden", border: `1px solid #bbf7d0` }}>
              <div style={{ padding: 20, borderBottom: "1px solid #bbf7d0" }}>
                <div style={{ fontWeight: 700, color: "#15803d", fontSize: 15 }}>📍 Our Location</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>Nohjheel, Mathura, Uttar Pradesh</div>
              </div>
              <div style={{ background: "#e7f3e8", height: 200, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: 40 }}>🗺️</div>
                <div style={{ fontSize: 13, color: "#64748b", textAlign: "center" }}>Nohjheel, Mathura<br />Uttar Pradesh, India</div>
                <button onClick={() => showToast("Opening Google Maps...")} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer", marginTop: 8 }}>View on Maps</button>
              </div>
            </div>
            <button onClick={() => showToast("Opening WhatsApp...")} style={{ width: "100%", background: "#25d366", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 15, cursor: "pointer", marginTop: 16, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
              💬 Chat on WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // ── CART DRAWER ──
  const cartDrawer = cartOpen && (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
      <div onClick={() => setCartOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: Math.min(420, window.innerWidth), background: cardBg, overflow: "auto", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontWeight: 800, fontSize: 20, color: textPrimary, margin: 0 }}>🛒 Your Cart ({cartCount})</h2>
          <button onClick={() => setCartOpen(false)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: textSecondary }}>✕</button>
        </div>
        <div style={{ flex: 1, overflow: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 20px", color: textSecondary }}>
              <div style={{ fontSize: 60, marginBottom: 16 }}>🛒</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Your cart is empty</div>
              <button onClick={() => { setCartOpen(false); setPage("shop"); }} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, cursor: "pointer", marginTop: 20 }}>Start Shopping</button>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: `1px solid ${border}` }}>
              <div style={{ background: "#f8fafc", borderRadius: 10, width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: textPrimary, marginBottom: 4 }}>{item.name}</div>
                <div style={{ fontSize: 13, color: textSecondary }}>₹{item.price}/{item.unit}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                  <div style={{ display: "flex", gap: 0, border: `1px solid ${border}`, borderRadius: 8, overflow: "hidden" }}>
                    <button onClick={() => { if (item.qty <= 1) removeFromCart(item.id); else setCart(prev => prev.map(i => i.id === item.id ? { ...i, qty: i.qty - 1 } : i)); }} style={{ padding: "4px 10px", background: "none", border: "none", cursor: "pointer", color: textPrimary }}>−</button>
                    <span style={{ padding: "4px 8px", fontWeight: 700, color: textPrimary, fontSize: 13 }}>{item.qty}</span>
                    <button onClick={() => setCart(prev => prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i))} style={{ padding: "4px 10px", background: "none", border: "none", cursor: "pointer", color: textPrimary }}>+</button>
                  </div>
                  <span style={{ fontWeight: 700, color: "#16a34a" }}>₹{item.price * item.qty}</span>
                  <button onClick={() => removeFromCart(item.id)} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 18, marginLeft: "auto" }}>🗑</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: `1px solid ${border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: textSecondary }}>Subtotal</span>
              <span style={{ fontWeight: 700, color: textPrimary }}>₹{cartTotal}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ color: textSecondary }}>Delivery</span>
              <span style={{ fontWeight: 700, color: "#16a34a" }}>{cartTotal >= 500 ? "FREE" : "₹40"}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20, fontWeight: 900, color: textPrimary, marginBottom: 20 }}>
              <span>Total</span>
              <span style={{ color: "#16a34a" }}>₹{cartTotal >= 500 ? cartTotal : cartTotal + 40}</span>
            </div>
            {cartTotal < 500 && <div style={{ background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "#ea580c", marginBottom: 16 }}>Add ₹{500 - cartTotal} more for free delivery!</div>}
            <button onClick={() => { setOrderSuccess(true); setCart([]); setCartOpen(false); showToast("Order placed successfully! 🎉"); }} style={{ width: "100%", background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "14px", fontWeight: 700, fontSize: 16, cursor: "pointer" }}>Proceed to Checkout →</button>
            <button onClick={() => setCartOpen(false)} style={{ width: "100%", background: "transparent", color: textSecondary, border: "none", padding: "12px", fontWeight: 600, cursor: "pointer", marginTop: 8 }}>Continue Shopping</button>
          </div>
        )}
      </div>
    </div>
  );

  // ── WISHLIST DRAWER ──
  const wishlistDrawer = wishlistOpen && (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000 }}>
      <div onClick={() => setWishlistOpen(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} />
      <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: Math.min(380, window.innerWidth), background: cardBg, overflow: "auto" }}>
        <div style={{ padding: "20px 24px", borderBottom: `1px solid ${border}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontWeight: 800, fontSize: 20, color: textPrimary, margin: 0 }}>♥ Wishlist ({wishlist.length})</h2>
          <button onClick={() => setWishlistOpen(false)} style={{ background: "none", border: "none", fontSize: 24, cursor: "pointer", color: textSecondary }}>✕</button>
        </div>
        <div style={{ padding: 24 }}>
          {wishlist.length === 0 ? (
            <div style={{ textAlign: "center", padding: 60, color: textSecondary }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>♡</div>
              <div style={{ fontWeight: 600 }}>No wishlist items yet</div>
            </div>
          ) : wishlist.map(item => (
            <div key={item.id} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: `1px solid ${border}`, alignItems: "center" }}>
              <span style={{ fontSize: 36 }}>{item.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: textPrimary }}>{item.name}</div>
                <div style={{ color: "#16a34a", fontWeight: 700 }}>₹{item.price}/{item.unit}</div>
              </div>
              <button onClick={() => { addToCart(item); toggleWishlist(item); }} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 8, padding: "7px 12px", fontWeight: 700, fontSize: 12, cursor: "pointer" }}>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // ── LOGIN MODAL ──
  const loginModal = showLogin && (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={() => setShowLogin(false)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
      <div style={{ position: "relative", background: cardBg, borderRadius: 20, padding: 36, width: Math.min(380, window.innerWidth - 40), boxSizing: "border-box" }}>
        <button onClick={() => setShowLogin(false)} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", fontSize: 22, cursor: "pointer", color: textSecondary }}>✕</button>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🍌</div>
          <h2 style={{ fontWeight: 800, color: textPrimary, margin: 0 }}>Chandra Enterprises</h2>
        </div>
        <div style={{ display: "flex", gap: 0, border: `1px solid ${border}`, borderRadius: 10, overflow: "hidden", marginBottom: 24 }}>
          {["login", "register"].map(t => (
            <button key={t} onClick={() => setLoginTab(t)} style={{ flex: 1, padding: "10px", background: loginTab === t ? "#16a34a" : "transparent", color: loginTab === t ? "#fff" : textSecondary, border: "none", fontWeight: 700, cursor: "pointer", textTransform: "capitalize", fontSize: 14 }}>{t === "login" ? "Login" : "Register"}</button>
          ))}
        </div>
        {loginTab === "login" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input placeholder="Phone or Email" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <input type="password" placeholder="Password" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <button onClick={() => { showToast("Welcome back! 👋"); setShowLogin(false); }} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>Login →</button>
            <div style={{ textAlign: "center", fontSize: 13, color: textSecondary }}>Or login with</div>
            <button onClick={() => { showToast("Google login coming soon!"); }} style={{ background: surface, border: `1px solid ${border}`, borderRadius: 10, padding: "11px", fontWeight: 600, cursor: "pointer", color: textPrimary, fontSize: 14 }}>🌐 Continue with Google</button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input placeholder="Full Name" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <input placeholder="Phone Number" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <input placeholder="Email Address" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <input type="password" placeholder="Create Password" style={{ padding: "11px 14px", border: `1px solid ${border}`, borderRadius: 10, fontSize: 14, background: surface, color: textPrimary, outline: "none" }} />
            <button onClick={() => { showToast("Account created! Welcome 🎉"); setShowLogin(false); }} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 10, padding: "12px", fontWeight: 700, cursor: "pointer", fontSize: 15 }}>Create Account →</button>
          </div>
        )}
      </div>
    </div>
  );

  // ── ORDER SUCCESS ──
  const orderSuccessModal = orderSuccess && (
    <div style={{ position: "fixed", inset: 0, zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)" }} />
      <div style={{ position: "relative", background: cardBg, borderRadius: 20, padding: 48, textAlign: "center", maxWidth: 420, width: "90%" }}>
        <div style={{ fontSize: 70, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontWeight: 900, fontSize: 26, color: "#16a34a", marginBottom: 8 }}>Order Placed!</h2>
        <p style={{ color: textSecondary, marginBottom: 24 }}>Your order has been placed successfully. You'll receive a confirmation on WhatsApp shortly.</p>
        <div style={{ background: "#f0fdf4", borderRadius: 12, padding: 16, marginBottom: 24 }}>
          <div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>Order ID</div>
          <div style={{ fontWeight: 800, fontSize: 20, color: "#16a34a" }}>CE{Date.now().toString().slice(-6)}</div>
        </div>
        <button onClick={() => setOrderSuccess(false)} style={{ background: "#16a34a", color: "#fff", border: "none", borderRadius: 12, padding: "12px 32px", fontWeight: 700, cursor: "pointer", fontSize: 16 }}>Continue Shopping</button>
      </div>
    </div>
  );

  const pageContent = {
    home: homePage,
    shop: shopPage,
    product: productPage,
    about: aboutPage,
    wholesale: wholesalePage,
    contact: contactPage,
  };

  return (
    <div style={{ background: bg, color: textPrimary, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", transition: "background 0.3s, color 0.3s" }}>
      <style>{`
        @keyframes bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #16a34a; border-radius: 4px; }
        button:hover { opacity: 0.92; }
        input::placeholder, textarea::placeholder { color: #9ca3af; }
      `}</style>
      {nav}
      <div style={{ minHeight: "70vh" }}>
        {pageContent[page] || homePage}
      </div>
      {footer}
      {cartDrawer}
      {wishlistDrawer}
      {loginModal}
      {orderSuccessModal}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      {/* WhatsApp Float Button */}
      <button onClick={() => showToast("WhatsApp: +91 98765 43210")} style={{ position: "fixed", bottom: 24, left: 24, background: "#25d366", color: "#fff", border: "none", borderRadius: "50%", width: 56, height: 56, fontSize: 26, cursor: "pointer", boxShadow: "0 4px 20px rgba(37,211,102,0.5)", zIndex: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>💬</button>
    </div>
  );
}

