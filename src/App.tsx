import { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  HelpCircle, 
  Plus, 
  Minus, 
  ChevronRight, 
  CreditCard, 
  Banknote,
  Info,
  Trash2,
  Edit3,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem, ViewType } from './types';
import { INITIAL_PRODUCTS, CATEGORIES } from './constants';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('pos');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  // POS Logic
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartSubtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);
  const tax = cartSubtotal * 0.08;
  const discount = cartSubtotal > 500 ? 20 : 0;
  const cartTotal = cartSubtotal + tax - discount;

  // Inventory Logic
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);

  const saveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name) return;
    
    setProducts(prev => {
      if (editingProduct.id) {
        return prev.map(p => p.id === editingProduct.id ? (editingProduct as Product) : p);
      }
      const newProduct: Product = {
        ...editingProduct as Product,
        id: Math.random().toString(36).substr(2, 9),
        image: editingProduct.image || `https://picsum.photos/seed/${editingProduct.name}/400/400`
      };
      return [...prev, newProduct];
    });
    setEditingProduct(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 h-16 glass-header flex justify-between items-center px-6 shadow-sm border-b border-outline-variant">
        <div className="flex items-center gap-8">
          <span className="text-xl font-extrabold text-primary-container tracking-tighter font-headline">PreciseERP</span>
          <div className="hidden md:flex gap-6 items-center">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'pos', label: 'POS System', icon: ShoppingCart },
              { id: 'reports', label: 'Reports', icon: BarChart3 },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`font-headline font-semibold text-sm tracking-tight transition-all pb-1 border-b-2 ${
                  currentView === item.id ? 'text-primary-container border-primary-container' : 'text-slate-500 border-transparent hover:text-primary-container'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex items-center bg-surface-container-high rounded-lg px-3 py-1.5">
            <Search className="text-outline w-4 h-4 mr-2" />
            <input 
              className="bg-transparent border-none focus:ring-0 text-sm w-48 font-body placeholder:text-slate-400" 
              placeholder="Global SKU Search..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2 text-slate-500 hover:bg-surface-container-high rounded-full transition-colors"><Bell className="w-5 h-5" /></button>
          <button className="p-2 text-slate-500 hover:bg-surface-container-high rounded-full transition-colors"><HelpCircle className="w-5 h-5" /></button>
          <div className="h-8 w-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary text-xs font-bold">JD</div>
        </div>
      </nav>

      <div className="flex pt-16 h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="hidden md:flex flex-col py-8 h-full w-64 fixed left-0 top-16 bg-surface-container-low z-40 border-r border-outline-variant">
          <div className="px-6 mb-8">
            <div className="flex items-center gap-3 mb-1">
              <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center">
                <Package className="text-white w-4 h-4" />
              </div>
              <span className="text-lg font-black text-primary-container font-headline uppercase tracking-tighter">Logistics</span>
            </div>
            <span className="font-body font-medium text-[11px] uppercase tracking-widest text-slate-400">Enterprise Tier</span>
          </div>
          
          <div className="flex flex-col gap-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
              { id: 'inventory', label: 'Inventory', icon: Package },
              { id: 'pos', label: 'POS System', icon: ShoppingCart },
              { id: 'reports', label: 'Reports', icon: BarChart3 },
              { id: 'settings', label: 'Settings', icon: Settings },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`flex items-center gap-4 px-6 py-3 font-body font-medium text-[13px] uppercase tracking-wider transition-all relative ${
                  currentView === item.id 
                    ? 'text-primary-container font-bold bg-white shadow-sm rounded-l-full ml-4' 
                    : 'text-slate-600 hover:text-primary-container hover:translate-x-1'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-auto px-6 py-8">
            <button 
              onClick={() => {
                if (currentView === 'inventory') setEditingProduct({});
                else {
                  setCart([]);
                  setCurrentView('pos');
                }
              }}
              className="w-full bg-primary text-white py-3 rounded-md font-headline font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition-all shadow-md"
            >
              <Plus className="w-4 h-4" /> New {currentView === 'inventory' ? 'Product' : 'Transaction'}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 md:ml-64 p-6 overflow-hidden flex flex-col gap-6">
          <AnimatePresence mode="wait">
            {currentView === 'pos' && (
              <motion.div 
                key="pos"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6 h-full"
              >
                <header className="flex flex-col gap-2">
                  <h1 className="text-3xl font-extrabold text-primary-container font-headline tracking-tight">Point of Sale</h1>
                  <p className="text-sm text-slate-500 font-body">Station #04 • Active Session: John Doe</p>
                </header>

                <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
                  {/* Product Catalog */}
                  <div className="col-span-12 lg:col-span-8 flex flex-col gap-6 min-h-0">
                    <div className="bg-surface-container-low rounded-xl p-4 flex gap-4 overflow-x-auto no-scrollbar">
                      {CATEGORIES.map(cat => (
                        <button
                          key={cat}
                          onClick={() => setSelectedCategory(cat)}
                          className={`px-6 py-3 rounded-lg font-headline font-bold text-sm whitespace-nowrap transition-all ${
                            selectedCategory === cat 
                              ? 'bg-primary-container text-white shadow-md' 
                              : 'bg-surface-container-lowest text-primary-container shadow-sm hover:bg-surface-container-high'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 overflow-y-auto pr-2 no-scrollbar pb-8">
                      {products
                        .filter(p => (selectedCategory === 'All Items' || p.category === selectedCategory) && p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map(product => (
                          <motion.div
                            layout
                            key={product.id}
                            onClick={() => addToCart(product)}
                            className="bg-surface-container-lowest p-4 rounded-xl shadow-sm hover:shadow-md transition-all group cursor-pointer border-b-2 border-transparent hover:border-primary"
                          >
                            <div className="aspect-square bg-surface-container-low rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                              <img 
                                src={product.image} 
                                alt={product.name} 
                                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                                referrerPolicy="no-referrer"
                              />
                              <div className="absolute bottom-2 right-2 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded">STOCK: {product.stock}</div>
                            </div>
                            <h3 className="font-headline font-bold text-sm text-on-surface mb-1 truncate">{product.name}</h3>
                            <p className="text-primary font-extrabold text-base">${product.price.toFixed(2)}</p>
                          </motion.div>
                        ))}
                    </div>
                  </div>

                  {/* Cart Summary */}
                  <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl shadow-soft-tint flex flex-col min-h-0 border border-outline-variant">
                    <div className="p-6 border-b border-surface-container-high flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="text-primary-container w-5 h-5" />
                        <h2 className="font-headline font-extrabold text-lg text-on-surface">Order Summary</h2>
                      </div>
                      <button 
                        onClick={() => setCart([])}
                        className="text-tertiary font-headline font-bold text-xs uppercase tracking-wider hover:underline"
                      >
                        Clear All
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
                      {cart.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-4 opacity-50">
                          <ShoppingCart className="w-12 h-12" />
                          <p className="font-headline font-bold">Cart is empty</p>
                        </div>
                      ) : (
                        cart.map(item => (
                          <div key={item.id} className="flex items-center gap-4 group">
                            <div className="w-12 h-12 bg-surface-container rounded-lg overflow-hidden flex-shrink-0">
                              <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-headline font-bold text-sm text-on-surface leading-tight">{item.name}</h4>
                              <p className="text-xs text-slate-400">SKU: {item.sku}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-headline font-bold text-sm w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="w-7 h-7 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <div className="text-right ml-2">
                              <p className="font-headline font-bold text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    <div className="p-6 bg-surface-container-low">
                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                          <span className="font-bold">${cartSubtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Tax (8%)</span>
                          <span className="font-bold">${tax.toFixed(2)}</span>
                        </div>
                        {discount > 0 && (
                          <div className="flex justify-between text-sm">
                            <span className="text-slate-500">Discount (PROMO20)</span>
                            <span className="text-tertiary font-bold">-${discount.toFixed(2)}</span>
                          </div>
                        )}
                        <div className="pt-4 mt-2 border-t border-surface-container-highest flex justify-between items-end">
                          <span className="font-headline font-extrabold text-base text-primary-container">TOTAL</span>
                          <span className="font-headline font-black text-3xl text-primary-container">${cartTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-4">
                        <button className="flex flex-col items-center justify-center gap-1 py-4 bg-surface-container-lowest border border-outline-variant rounded-lg hover:bg-surface-container-high transition-all">
                          <Banknote className="w-5 h-5 text-slate-600" />
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Cash</span>
                        </button>
                        <button className="flex flex-col items-center justify-center gap-1 py-4 bg-secondary-container text-on-secondary-container rounded-lg border border-transparent hover:brightness-95 transition-all">
                          <CreditCard className="w-5 h-5" />
                          <span className="text-[10px] font-bold uppercase tracking-wider">Card</span>
                        </button>
                      </div>

                      <button 
                        disabled={cart.length === 0}
                        className="w-full py-5 bg-gradient-to-br from-primary to-primary-container text-white rounded-xl font-headline font-extrabold text-lg flex items-center justify-center gap-3 active:scale-95 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Complete Checkout
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {currentView === 'inventory' && (
              <motion.div 
                key="inventory"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6 h-full overflow-y-auto no-scrollbar pb-12"
              >
                <header className="flex justify-between items-end">
                  <div>
                    <p className="text-[12px] font-bold text-primary-container uppercase tracking-widest mb-1">Stock Management</p>
                    <h1 className="text-4xl font-extrabold font-headline text-on-surface tracking-tight">Product Inventory</h1>
                  </div>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => setEditingProduct({})}
                      className="px-8 py-2.5 bg-primary text-white font-bold text-sm rounded-lg shadow-soft-tint hover:bg-primary-container transition-all flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" /> Add Product
                    </button>
                  </div>
                </header>

                {/* Product List Table */}
                <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-soft-tint border border-outline-variant">
                  <table className="w-full text-left border-collapse">
                    <thead className="bg-surface-container text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      <tr>
                        <th className="px-8 py-4">Product</th>
                        <th className="px-8 py-4">SKU</th>
                        <th className="px-8 py-4">Category</th>
                        <th className="px-8 py-4 text-right">Price</th>
                        <th className="px-8 py-4">Stock</th>
                        <th className="px-8 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-container-low">
                      {products.map(product => (
                        <tr key={product.id} className="hover:bg-surface-container-low transition-colors group">
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded bg-surface-container-highest flex items-center justify-center overflow-hidden">
                                <img src={product.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                              </div>
                              <span className="font-bold text-on-surface">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-mono text-xs text-slate-500">{product.sku}</td>
                          <td className="px-8 py-5">
                            <span className="px-3 py-1 bg-surface-container-high text-primary-container text-[10px] font-bold rounded-full uppercase">
                              {product.category}
                            </span>
                          </td>
                          <td className="px-8 py-5 font-bold text-on-surface text-right">${product.price.toFixed(2)}</td>
                          <td className="px-8 py-5">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${product.stock < 5 ? 'bg-tertiary' : 'bg-primary'}`}></div>
                              <span className={`font-medium ${product.stock < 5 ? 'text-tertiary font-bold' : ''}`}>{product.stock} Units</span>
                            </div>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => setEditingProduct(product)}
                                className="p-2 text-slate-400 hover:text-primary-container transition-colors"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => setProducts(prev => prev.filter(p => p.id !== product.id))}
                                className="p-2 text-slate-400 hover:text-tertiary transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {(currentView === 'dashboard' || currentView === 'reports' || currentView === 'settings') && (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full text-slate-400 gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center">
                  <Info className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-headline font-bold uppercase tracking-widest">{currentView} View Coming Soon</h2>
                <button 
                  onClick={() => setCurrentView('pos')}
                  className="text-primary-container font-bold hover:underline"
                >
                  Return to POS
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* Product Modal (Add/Edit) */}
      <AnimatePresence>
        {editingProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingProduct(null)}
              className="absolute inset-0 bg-on-surface/20 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-surface-container-lowest rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <header className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
                <div>
                  <h2 className="text-2xl font-extrabold font-headline text-primary-container">
                    {editingProduct.id ? 'Edit Product' : 'New Product'}
                  </h2>
                  <p className="text-xs text-slate-500 font-body uppercase tracking-widest mt-1">Stock Management</p>
                </div>
                <button onClick={() => setEditingProduct(null)} className="p-2 hover:bg-surface-container-high rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </header>

              <form onSubmit={saveProduct} className="flex-1 overflow-y-auto p-8 space-y-8 no-scrollbar">
                <section>
                  <div className="flex items-center gap-2 mb-6">
                    <Info className="text-primary-container w-5 h-5" />
                    <h3 className="text-lg font-bold font-headline">General Info</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Product Name</label>
                      <input 
                        required
                        className="w-full bg-surface-container-high border-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all font-body"
                        placeholder="Ex: Laptop Enterprise X1"
                        value={editingProduct.name || ''}
                        onChange={e => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">SKU / Code</label>
                      <input 
                        required
                        className="w-full bg-surface-container-high border-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all font-mono text-sm"
                        placeholder="PRD-00123"
                        value={editingProduct.sku || ''}
                        onChange={e => setEditingProduct({ ...editingProduct, sku: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Category</label>
                      <select 
                        className="w-full bg-surface-container-high border-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all font-body"
                        value={editingProduct.category || 'Electronics'}
                        onChange={e => setEditingProduct({ ...editingProduct, category: e.target.value })}
                      >
                        {CATEGORIES.filter(c => c !== 'All Items').map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                </section>

                <section className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary-container">
                  <div className="flex items-center gap-2 mb-6">
                    <Package className="text-primary-container w-5 h-5" />
                    <h3 className="text-lg font-bold font-headline">Inventory</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Quantity in Stock</label>
                      <input 
                        type="number"
                        className="w-full bg-white border-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all font-bold text-xl"
                        value={editingProduct.stock || 0}
                        onChange={e => setEditingProduct({ ...editingProduct, stock: parseInt(e.target.value) || 0 })}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Price ($)</label>
                      <input 
                        type="number"
                        step="0.01"
                        className="w-full bg-white border-none rounded-lg p-3 focus:ring-2 focus:ring-primary-container transition-all font-bold text-xl"
                        value={editingProduct.price || 0}
                        onChange={e => setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })}
                      />
                    </div>
                  </div>
                </section>
              </form>

              <footer className="p-6 border-t border-outline-variant bg-surface-container-low flex justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-6 py-2.5 text-primary-container font-bold text-sm hover:bg-surface-container-high rounded transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={saveProduct}
                  className="px-8 py-2.5 bg-primary text-white font-bold text-sm rounded-lg shadow-soft-tint hover:bg-primary-container transition-all"
                >
                  Save Product
                </button>
              </footer>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
