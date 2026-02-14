import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
const GLOBAL_INVENTORY = [
  { id: 1, name: "iPhone 15 Pro Max", price: 1199, stock: 12, category: "Mobile", brand: "Apple", img: "https://picsum.photos/seed/iphone/500/500", rating: 4.8 },
  { id: 2, name: "MacBook Pro M3 Max", price: 2499, stock: 5, category: "Laptop", brand: "Apple", img: "https://picsum.photos/seed/macbook/500/500", rating: 4.9 },
  { id: 3, name: "Sony PS5 Slim", price: 499, stock: 8, category: "Gaming", brand: "Sony", img: "https://picsum.photos/seed/ps5/500/500", rating: 4.9 },
  { id: 4, name: "Sony WH-1000XM5", price: 399, stock: 15, category: "Audio", brand: "Sony", img: "https://picsum.photos/seed/sonyheadphones/500/500", rating: 4.7 },
  { id: 5, name: "iPad Pro M2", price: 1099, stock: 6, category: "Tablet", brand: "Apple", img: "https://picsum.photos/seed/ipad/500/500", rating: 4.8 },
  { id: 6, name: "Samsung S24 Ultra", price: 1299, stock: 10, category: "Mobile", brand: "Samsung", img: "https://picsum.photos/seed/samsung/500/500", rating: 4.7 },
  { id: 7, name: "Apple Watch Ultra 2", price: 799, stock: 7, category: "Watch", brand: "Apple", img: "https://picsum.photos/seed/watch/500/500", rating: 4.9 },
  { id: 8, name: "Dell XPS 15", price: 1899, stock: 4, category: "Laptop", brand: "Dell", img: "https://picsum.photos/seed/dell/500/500", rating: 4.6 },
  { id: 9, name: "AirPods Pro 2", price: 249, stock: 25, category: "Audio", brand: "Apple", img: "https://picsum.photos/seed/airpods/500/500", rating: 4.8 },
  { id: 10, name: "Nintendo Switch OLED", price: 349, stock: 14, category: "Gaming", brand: "Nintendo", img: "https://picsum.photos/seed/nintendo/500/500", rating: 4.9 },
  { id: 11, name: "Google Pixel 8 Pro", price: 999, stock: 9, category: "Mobile", brand: "Google", img: "https://picsum.photos/seed/pixel/500/500", rating: 4.6 },
  { id: 12, name: "Bose QC Ultra", price: 429, stock: 11, category: "Audio", brand: "Bose", img: "https://picsum.photos/seed/bose/500/500", rating: 4.7 },
  { id: 13, name: "GoPro Hero 12", price: 399, stock: 13, category: "Camera", brand: "GoPro", img: "https://picsum.photos/seed/gopro/500/500", rating: 4.5 },
  { id: 14, name: "Logitech MX Master 3S", price: 99, stock: 30, category: "Accessory", brand: "Logitech", img: "https://picsum.photos/seed/mouse/500/500", rating: 4.8 },
  { id: 15, name: "Kindle Paperwhite", price: 139, stock: 20, category: "Tablet", brand: "Amazon", img: "https://picsum.photos/seed/kindle/500/500", rating: 4.7 },
  { id: 16, name: "Canon EOS R5", price: 3399, stock: 3, category: "Camera", brand: "Canon", img: "https://picsum.photos/seed/canon/500/500", rating: 4.9 },
  { id: 17, name: "Keychron K2 Keyboard", price: 89, stock: 40, category: "Accessory", brand: "Keychron", img: "https://picsum.photos/seed/keyboard/500/500", rating: 4.7 },
  { id: 18, name: "Marshall Speaker", price: 169, stock: 18, category: "Audio", brand: "Marshall", img: "https://picsum.photos/seed/marshall/500/500", rating: 4.8 },
  { id: 19, name: "Samsung Tab S9", price: 899, stock: 5, category: "Tablet", brand: "Samsung", img: "https://picsum.photos/seed/samtab/500/500", rating: 4.8 },
  { id: 20, name: "ASUS ROG Laptop", price: 2199, stock: 4, category: "Laptop", brand: "ASUS", img: "https://picsum.photos/seed/asus/500/500", rating: 4.9 },
  { id: 21, name: "Nothing Phone (2)", price: 599, stock: 15, category: "Mobile", brand: "Nothing", img: "https://picsum.photos/seed/nothing/500/500", rating: 4.5 },
  { id: 22, name: "DJI Drone", price: 759, stock: 7, category: "Camera", brand: "DJI", img: "https://picsum.photos/seed/drone/500/500", rating: 4.8 },
  { id: 23, name: "Razer Gaming Mouse", price: 69, stock: 50, category: "Accessory", brand: "Razer", img: "https://picsum.photos/seed/razer/500/500", rating: 4.6 },
  { id: 24, name: "Beats Headphones", price: 349, stock: 12, category: "Audio", brand: "Beats", img: "https://picsum.photos/seed/beats/500/500", rating: 4.4 },
  { id: 25, name: "Xbox Series X", price: 499, stock: 9, category: "Gaming", brand: "Microsoft", img: "https://picsum.photos/seed/xbox/500/500", rating: 4.9 }
];
const safeJSONParse = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.error("Storage Error for " + key, e);
    return fallback;
  }
};

function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("intl_prods");
    if (!saved || JSON.parse(saved).length === 0) {
      return GLOBAL_INVENTORY;
    }
    return JSON.parse(saved);
  });

  const [address, setAddress] = useState({ fullName: '', phone: '', city: '', pincode: '', street: '' });
  const [orders, setOrders] = useState(() => safeJSONParse("intl_orders", []));
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [view, setView] = useState('login');
  const [activeCat, setActiveCat] = useState('All');
  const [search, setSearch] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', stock: '', category: 'Mobile', img: '', brand: 'Apple' });

  // --- NEW STATES ---
  const [sortBy, setSortBy] = useState('Default');
  const [coupon, setCoupon] = useState('');
  const [manualDiscount, setManualDiscount] = useState(0);
  const [historyProduct, setHistoryProduct] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const chartData = useMemo(() => {
  return [...orders].reverse().slice(0, 6).map(o => ({
    name: o.orderId.slice(-4), 
    revenue: parseFloat(o.total)
  })).reverse(); 
}, [orders]);
  const catData = useMemo(() => {
    const counts = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [products]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // --- Invoice Download Function ---
  const downloadInvoice = (order) => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.setTextColor(59, 130, 246);
      doc.text("TECH STORE", 105, 20, { align: "center" });

      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text("International Gadget Hub - Official Invoice", 105, 28, { align: "center" });

      doc.setTextColor(0);
      doc.text(`Order ID: ${order.orderId}`, 14, 45);
      doc.text(`Date: ${order.date}`, 14, 52);
      doc.text(`Payment: ${order.method}`, 14, 59);

      doc.setFontSize(10);
      doc.text("Shipping Address:", 14, 70);
      doc.setFontSize(9);
      doc.text(`${order.shippingAddress?.fullName || 'Customer'}`, 14, 75);
      doc.text(`${order.shippingAddress?.street || ''}, ${order.shippingAddress?.city || ''} - ${order.shippingAddress?.pincode || ''}`, 14, 80);

      const tableRows = order.items.map(item => [
        item.name,
        item.qty.toString(),
        `$${item.price}`,
        `$${(item.price * item.qty).toFixed(2)}`
      ]);

      doc.autoTable({
        startY: 90,
        head: [['Product Name', 'Qty', 'Unit Price', 'Total']],
        body: tableRows,
        theme: 'grid',
        headStyles: { fillColor: [59, 130, 246] }
      });

      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setFontSize(14);
      doc.text(`Grand Total: $${order.total}`, 196, finalY, { align: "right" });

      doc.save(`Invoice_${order.orderId}.pdf`);

    } catch (error) {
      console.error("PDF Error:", error);
      alert("Error generating PDF. Check console for details.");
    }
  };
  useEffect(() => {
    localStorage.setItem("intl_prods", JSON.stringify(products));
    localStorage.setItem("intl_orders", JSON.stringify(orders));
  }, [products, orders]);

  useEffect(() => {
    const handler = setTimeout(() => { setDebouncedSearch(search); }, 400);
    return () => clearTimeout(handler);
  }, [search]);

  useEffect(() => {
    const timer = setTimeout(() => { setIsLoading(false); }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => { setToast(prev => ({ ...prev, show: false })); }, 3000);
  };

  const updateCartQty = (id, delta) => {
    setCart(prev => prev
      .map(item => item.id === id ? { ...item, qty: item.qty + delta } : item)
      .filter(item => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const bundleDiscount = useMemo(() => {
    const hasAppleMobile = cart.some(i => i.brand?.toLowerCase() === 'apple' && i.category?.toLowerCase() === 'mobile');
    const hasAppleWatch = cart.some(i => i.brand?.toLowerCase() === 'apple' && i.category?.toLowerCase() === 'watch');
    return (hasAppleMobile && hasAppleWatch) ? 100 : 0;
  }, [cart]);

  const subtotal = cart.reduce((acc, curr) => acc + (curr.price * curr.qty), 0);
  const finalTotal = (subtotal - bundleDiscount) * (1 - manualDiscount);

  const applyCoupon = () => {
    if (coupon.toUpperCase() === 'SAVE10') {
      setManualDiscount(0.10);
      showToast("Success! 10% Discount Applied.", "success");
    } else {
      showToast("Invalid Coupon Code!", "error");
      setManualDiscount(0);
    }
  };

  const handleWishlist = (p) => {
    const exists = wishlist.find(i => i.id === p.id);
    setWishlist(exists ? wishlist.filter(i => i.id !== p.id) : [...wishlist, p]);
  };

  const handleAddToCart = (p) => {
    if (p.stock <= 0) {
      showToast("Sorry, this item is Out of Stock!", "error");
      return;
    }
    setCart(prev => {
      const isPresent = prev.find(item => item.id === p.id);
      if (isPresent) return prev.map(item => item.id === p.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...p, qty: 1 }];
    });
    setIsCartOpen(true);
    showToast(`${p.name} added to cart!`, "success");
  };
  // --- CORRECTED PAYMENT FUNCTION ---
  const processPayment = (method) => {
    setIsProcessing(true);
    setTimeout(() => {
      // Stock Update
      setProducts(prevProducts =>
        prevProducts.map(p => {
          const itemInCart = cart.find(c => c.id === p.id);
          return itemInCart ? { ...p, stock: Math.max(0, p.stock - itemInCart.qty) } : p;
        })
      );
      const orderData = {
        orderId: `TXN-${Math.random().toString(36).toUpperCase().substr(2, 9)}`,
        items: [...cart], 
        shippingAddress: { ...address }, 
        total: finalTotal.toFixed(2),
        method,
        date: new Date().toLocaleString(),
        status: 'Confirmed'
      };

      setOrders(prev => [orderData, ...prev]);
      setCheckoutStep('receipt');
      setCart([]);
      setAddress({ fullName: '', phone: '', city: '', pincode: '', street: '' }); // Reset address
      setManualDiscount(0);
      setIsProcessing(false);
      showToast("Order placed successfully!", "success");
    }, 2000);
  };

  const deleteOrder = (id) => { if (window.confirm("Delete order?")) setOrders(orders.filter(o => o.orderId !== id)); };
  const addProduct = (e) => {
    e.preventDefault();
    const payload = { ...newProduct, id: Date.now(), price: Number(newProduct.price), stock: Number(newProduct.stock), rating: 5.0 };
    setProducts([payload, ...products]);
    setNewProduct({ name: '', price: '', stock: '', category: 'Mobile', img: '', brand: 'Apple' });
    showToast("Product added successfully!");
  };

  const deleteProduct = (id) => { if (window.confirm("Remove from store?")) setProducts(products.filter(p => p.id !== id)); };

  const categories = useMemo(() => ['All', ...new Set(products.map(p => p.category))], [products]);

 const filteredItems = useMemo(() => {
  let result = products.filter(
    p =>
      (activeCat === 'All' || p.category === activeCat) &&
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );
  if (sortBy === 'Low') result.sort((a, b) => a.price - b.price);
  if (sortBy === 'High') result.sort((a, b) => b.price - a.price);
  return result;
}, [products, activeCat, debouncedSearch, sortBy]);
  // --- UI RENDER ---
  if (view === 'login') return (
    <div className={`auth-gateway ${isDarkMode ? 'dark' : ''}`}>
      <div className="auth-card-pro animate-pop">
        <div className="auth-brand">TECH<span>STORE</span></div>
        <p className="auth-tag">International Gadget Hub</p>
        <div className="input-group-pro">
          <input type="text" placeholder="Access Username" />
          <input type="password" placeholder="Secure Password" />
        </div>
        <button className="btn-main-pro" onClick={() => setView('shop')}>Authenticate & Launch</button>
      </div>
    </div>
  );
 return (
  <div className={`store-root ${isDarkMode ? 'dark' : ''}`} 
       style={{ minHeight: '100vh', background: 'var(--bg)', transition: 'background 0.4s' }}>
    
    <nav className="navbar-pro">
      <div className="nav-container-pro">
        <div className="brand-logo-pro" onClick={() => setView('shop')}>TS<span>.</span></div>
        <div className="search-box-pro">
          <input type="text" placeholder="Search global inventory..." onChange={(e) => setSearch(e.target.value)} />
          <div className="search-shortcut">/</div>
        </div>
          <div className="nav-actions-pro">
            <button className="theme-btn-pro" onClick={() => setIsDarkMode(!isDarkMode)}>{isDarkMode ? '☀️' : '🌙'}</button>
            <div className="nav-stat-item" onClick={() => setView('orders')}>📦 {orders.length > 0 && <span className="stat-badge">{orders.length}</span>}</div>
            <div className="nav-stat-item" onClick={() => setView('wishlist')}>❤️ {wishlist.length > 0 && <span className="stat-badge">{wishlist.length}</span>}</div>
            <div className="nav-stat-item" onClick={() => setIsCartOpen(true)}>🛒 {cart.length > 0 && <span className="stat-badge">{cart.length}</span>}</div>
            <button className="btn-admin-pro" onClick={() => setView('admin')}>Enterprise Console</button>
          </div>
        </div>
      </nav>
      {/* PRICE HISTORY OVERLAY */}
      {historyProduct && (
        <div className="modal-overlay-pro" onClick={() => setHistoryProduct(null)}>
          <div className="modal-card-pro animate-pop" onClick={e => e.stopPropagation()}>
            <div className="secure-badge">LIVE TREND</div>
            <h3>{historyProduct.name} (30D)</h3>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', height: '100px', margin: '20px 0' }}>
              {[historyProduct.price + 120, historyProduct.price - 40, historyProduct.price + 60, historyProduct.price].map((h, i) => (
                <div key={i}><div style={{ background: i === 3 ? 'var(--prm)' : '#cbd5e1', width: '25px', height: `${(h / 3000) * 100}px`, borderRadius: '4px' }}></div><small>${h}</small></div>
              ))}
            </div>
            <button className="btn-main-pro" onClick={() => setHistoryProduct(null)}>Close Tracker</button>
          </div>
        </div>
      )}
      <div className={`side-cart ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header-pro">
          <h3>Shopping Bag</h3>
          <button className="theme-btn-pro" onClick={() => setIsCartOpen(false)}>×</button>
        </div>
        <div className="cart-body-pro">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <p style={{ fontSize: '40px' }}>🛒</p>
              <p>your basket is empty</p>
              <button className="btn-main-pro" onClick={() => setIsCartOpen(false)}>Continue Shopping</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-tile-pro">
                <img src={item.img} alt="" />
                <div className="tile-info">
                  <h4>{item.name}</h4>
                  <strong>${item.price}</strong>
                  <div className="qty-pick-pro" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => updateCartQty(item.id, -1)}>-</button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateCartQty(item.id, 1)}>+</button>
                    <button onClick={() => removeFromCart(item.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '18px', marginLeft: '10px' }}>🗑️</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer-pro" style={{ padding: '20px', borderTop: '1px solid var(--brd)' }}>
            {bundleDiscount > 0 && <div style={{ color: 'var(--prm)', fontWeight: '800', marginBottom: '10px' }}>🎁 Apple Bundle Applied: -$100</div>}
            <div style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
              <input type="text" placeholder="Coupon SAVE10" value={coupon} onChange={(e) => setCoupon(e.target.value)} style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid var(--brd)' }} />
              <button onClick={applyCoupon} className="btn-admin-pro">Apply</button>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}><span>Total Payable</span> <strong>${finalTotal.toFixed(2)}</strong></div>
            <button className="btn-checkout-pro premium" onClick={() => setCheckoutStep('address')}>Secure Checkout</button>
          </div>
        )}
      </div>
      <main className="viewport-pro">
        {view === 'shop' && (
          <>
            <div className="cat-scroll-pro" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>{categories.map(c => <button key={c} className={`cat-btn-pro ${activeCat === c ? 'active' : ''}`} onClick={() => setActiveCat(c)}>{c}</button>)}</div>
              <select className="cat-btn-pro" value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{ border: '1px solid var(--prm)', color: 'var(--prm)' }}>
                <option value="Default">Featured First</option>
                <option value="Low">Price: Low to High</option>
                <option value="High">Price: High to Low</option>
              </select>
            </div>

            <div className="grid-pro">
              {isLoading
                ? Array.from({ length: 12 }).map((_, i) => ( 
                  <div key={i} className="card-pro skeleton">
                    <div className="card-img-pro skeleton-box"></div>
                    <div className="card-body-pro"><div className="skeleton-line"></div><div className="skeleton-line short"></div></div>
                  </div>
                ))
                : filteredItems.map(p => ( 
                  <div key={p.id} className="card-pro">
                    <div className={`wish-btn-pro ${wishlist.find(w => w.id === p.id) ? 'active' : ''}`} onClick={() => handleWishlist(p)}>
                      <svg viewBox="0 0 24 24" width="20"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                    </div>
                    <div className="card-img-pro" onClick={() => setHistoryProduct(p)} style={{ cursor: 'pointer' }}><img src={p.img} alt={p.name} /></div>
                    <div className="card-body-pro">
                      <span className="price-pro">${p.price}</span>
                      <h3>{p.name}</h3>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px' }}>
                        <small>⭐ {p.rating} | Stock: {p.stock}</small>
                        <button className="btn-add-pro" onClick={() => handleAddToCart(p)} disabled={p.stock <= 0} style={{ opacity: p.stock <= 0 ? 0.5 : 1, cursor: p.stock <= 0 ? 'not-allowed' : 'pointer' }}>
                          {p.stock > 0 ? '+' : 'Out'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </>
        )}
        {view === 'wishlist' && (
          <div className="animate-up">
            <div className="view-header-pro"><button className="btn-back-pro" onClick={() => setView('shop')}>← Back to Store</button><h2>Saved Items</h2></div>
            <div className="grid-pro">{wishlist.map(p => (
              <div key={p.id} className="card-pro"><div className="card-img-pro"><img src={p.img} alt="" /></div><div className="card-body-pro"><h3>{p.name}</h3><button className="btn-main-pro" onClick={() => handleAddToCart(p)}>Add to Cart</button></div></div>
            ))}</div>
          </div>
        )}


        {view === 'orders' && (
          <div className="animate-up">
            <div className="view-header-pro"><button className="btn-back-pro" onClick={() => setView('shop')}>← Back</button><h2>Purchase History</h2></div>
            {orders.map(o => (
              <div key={o.orderId} className="order-receipt-min">
                <div className="order-info-row">
                  <strong>{o.orderId}</strong><span>{o.date}</span><strong className="price-pro">${o.total}</strong>
                  <button
                    onClick={() => downloadInvoice(o)}
                    style={{
                      background: '#3b82f6',
                      color: 'white',
                      border: 'none',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      marginRight: '10px',
                      fontSize: '12px'
                    }}
                  >
                    📄 Bill
                  </button>
                  <button onClick={() => deleteOrder(o.orderId)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>
        )}
        {view === 'admin' && (
  <div className="admin-dashboard animate-up">
    <div className="admin-head-pro">
      <h2>Enterprise Console</h2>
      <button className="btn-exit-pro premium" onClick={() => setView('shop')}>Exit Console</button>
    </div>
    
    <div className="stats-grid-pro">
      
      <div className="charts-section-pro" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', margin: '20px 0' }}>
        
        {/* १. Sales Revenue Trend Chart */}
        <div className="panel-pro" style={{ height: '300px', padding: '20px', borderRadius: '15px' }}>
          <h3 style={{ fontSize: '14px', marginBottom: '10px', color: isDarkMode ? '#fff' : '#000' }}>Sales Revenue Trend</h3>
          
          {chartData.length > 0 ? (
  <ResponsiveContainer width="100%" height="80%">
    <LineChart data={chartData}>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDarkMode ? "#334155" : "#e2e8f0"} />
      <XAxis 
        dataKey="name" 
        stroke={isDarkMode ? "#94a3b8" : "#64748b"} 
        fontSize={12} 
      />
      <YAxis 
        stroke={isDarkMode ? "#94a3b8" : "#64748b"} 
        fontSize={12} 
      />
      <Tooltip 
        contentStyle={{ 
          backgroundColor: isDarkMode ? "#1e293b" : "#fff", 
          borderColor: isDarkMode ? "#334155" : "#e2e8f0",
          color: isDarkMode ? "#f1f5f9" : "#0f172a",
          borderRadius: '10px'
        }} 
      />
      <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} />
    </LineChart>
  </ResponsiveContainer>
) : (
  <div style={{ display: 'flex', height: '80%', alignItems: 'center', justifyContent: 'center', color: isDarkMode ? '#64748b' : '#888' }}>
    <p>No sales data yet 📊</p>
  </div>
)}
</div>
<div className="panel-pro" style={{ height: '300px', padding: '20px', borderRadius: '15px' }}>
  <h3 style={{ fontSize: '14px', marginBottom: '10px', color: isDarkMode ? '#fff' : '#000' }}>Stock Mix</h3>
  
  {catData.length > 0 ? (
    <ResponsiveContainer width="100%" height="80%">
      <PieChart>
        <Pie data={catData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
          {catData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            backgroundColor: isDarkMode ? "#1e293b" : "#fff", 
            borderColor: isDarkMode ? "#334155" : "#e2e8f0",
            color: isDarkMode ? "#f1f5f9" : "#0f172a",
            borderRadius: '10px'
          }} 
        />
      </PieChart>
    </ResponsiveContainer>
  ) : (
    <div style={{ display: 'flex', height: '80%', alignItems: 'center', justifyContent: 'center', color: isDarkMode ? '#64748b' : '#888' }}>
      <p>No products in inventory 📦</p>
    </div>
  )}
        </div>
      </div>

      <div className="stat-card"><h5>Total Revenue</h5><h2>${orders.reduce((s, o) => s + Number(o.total), 0).toLocaleString()}</h2></div>
      <div className="stat-card"><h5>Active Products</h5><h2>{products.length}</h2></div>
      <div className="stat-card"><h5>Total Sales</h5><h2>{orders.length}</h2></div>
    </div>
     <div className="admin-main-grid">
              <div className="panel-pro">
                <h3>Provision New Product</h3>
                <div style={{ marginBottom: '10px' }}>
                  <button className="btn-save-pro" style={{ background: '#64748b', padding: '10px' }} onClick={() => {
                    if (window.confirm("Reset entire inventory to default 20 items? This will erase custom changes.")) {
                      setProducts(GLOBAL_INVENTORY);
                      localStorage.setItem("intl_prods", JSON.stringify(GLOBAL_INVENTORY));
                      alert("Inventory Reset!");
                    }
                  }}>↻ Reset Stock to Default</button>
                </div>
                <form onSubmit={addProduct}>
                  <div className="inp-pro"><label>Product Name</label><input type="text" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required /></div>
                  <div className="inp-pro"><label>Unit Price ($)</label><input type="number" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required /></div>
                  <div className="inp-pro"><label>Stock Level</label><input type="number" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} required /></div>
                  <div className="inp-pro"><label>Category</label><input type="text" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} required /></div>
                  <div className="inp-pro"><label>Brand</label><input type="text" value={newProduct.brand} onChange={e => setNewProduct({ ...newProduct, brand: e.target.value })} required /></div>
                  <div className="inp-pro"><label>Image URL</label><input type="text" value={newProduct.img} onChange={e => setNewProduct({ ...newProduct, img: e.target.value })} required /></div>
                  <button type="submit" className="btn-save-pro">Publish to Catalog 🚀</button>
                </form>
              </div>
              <div className="panel-pro">
                <h3>Global Inventory</h3>
                <div className="inv-table-pro">
                  {products.map(p => (
                    <div key={p.id} className="inv-row-pro">
                      <img src={p.img} alt="" style={{ width: '40px', borderRadius: '5px' }} />
                      <div style={{ flex: 1, marginLeft: '15px' }}><strong>{p.name}</strong><br /><small>{p.brand} | {p.stock} units</small></div>
                      <button className="btn-del-pro" onClick={() => deleteProduct(p.id)}>🗑️</button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

     {checkoutStep === 'address' && (
  <div className="modal-overlay-pro">
    <div className="modal-card-pro animate-pop" style={{ maxWidth: '400px' }}>
      <h2>Shipping Address 🏠</h2>
      <div className="address-form" style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '15px' }}>
        
        <input 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          type="text" 
          placeholder="Full Name" 
          value={address.fullName} 
          onChange={(e) => setAddress({ ...address, fullName: e.target.value })} 
        />
        <input 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          type="text" 
          placeholder="Phone Number" 
          value={address.phone} 
          onChange={(e) => setAddress({ ...address, phone: e.target.value })} 
        />
  
        <input 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          type="text" 
          placeholder="City" 
          value={address.city} 
          onChange={(e) => setAddress({ ...address, city: e.target.value })} 
        />

        <input 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} 
          type="text" 
          placeholder="Pincode" 
          value={address.pincode} 
          onChange={(e) => setAddress({ ...address, pincode: e.target.value })} 
        />
        
        <textarea 
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc', minHeight: '60px' }} 
          placeholder="Full Address" 
          value={address.street} 
          onChange={(e) => setAddress({ ...address, street: e.target.value })}
        ></textarea>

        <button className="btn-main-pro" onClick={() => {
          if (!address.fullName || !address.phone || !address.city) return alert("Please fill all details!");
          setCheckoutStep('payment');
        }}>Proceed to Payment</button>
        
        <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer' }} onClick={() => setCheckoutStep(null)}>Cancel</button>
      </div>
    </div>
  </div>
)}
      {checkoutStep === 'payment' && (
        <div className="modal-overlay-pro">
          <div className="modal-card-pro animate-pop">
            {isProcessing ? <h3>Verifying Transaction...</h3> : (
              <>
                <h2>Payment Method</h2>
                <div className="pay-item-pro" onClick={() => processPayment('Card')}>💳 Credit / Debit Card</div>
                <div className="pay-item-pro" onClick={() => processPayment('UPI')}>📱 UPI / Digital Wallet</div>
                <button className="btn-main-pro" style={{ background: '#ff4d4d', marginTop: '20px' }} onClick={() => setCheckoutStep(null)}>Cancel Payment</button>
              </>
            )}
          </div>
        </div>
      )}
      {checkoutStep === 'receipt' && (
        <div className="modal-overlay-pro">
          <div className="receipt-card-pro animate-pop">
            <div className="success-pulse">✓</div>
            <h2>Transaction Successful!</h2>
            <button className="btn-main-pro" onClick={() => { setCheckoutStep(null); setView('orders'); }}>View Order History</button>
          </div>
        </div>
      )}

      {toast.show && (
        <div className={`toast-message ${toast.type}`} style={{
          position: 'fixed', bottom: '20px', right: '20px',
          background: toast.type === 'success' ? '#22c55e' : '#ef4444',
          color: 'white', padding: '12px 20px', borderRadius: '8px', zIndex: 9999
        }}>
          {toast.message}
        </div>
      )}
    </div>
  );
}
export default App;