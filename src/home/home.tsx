import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

const INITIAL_ITEMS = [
    { id: 1, name: "White Rice", price: 10, category: ["food", "grains"] },
    { id: 2, name: "Brown Rice", price: 12, category: ["food", "grains"] },
    { id: 3, name: "Basmati Rice", price: 18, category: ["food", "grains"] },
    { id: 4, name: "Wheat Flour", price: 8, category: ["food", "grains"] },
    { id: 5, name: "Oats", price: 14, category: ["food", "grains"] },
    { id: 6, name: "Corn Flour", price: 7, category: ["food", "grains"] },
    { id: 7, name: "Semolina", price: 9, category: ["food", "grains"] },
    { id: 8, name: "Sugar", price: 5, category: ["food", "pantry"] },
    { id: 9, name: "Salt", price: 2, category: ["food", "pantry"] },
    { id: 10, name: "Cooking Oil", price: 20, category: ["food", "pantry"] },
    { id: 11, name: "Soy Sauce", price: 6, category: ["food", "pantry"] },
    { id: 12, name: "Vinegar", price: 4, category: ["food", "pantry"] },
    { id: 13, name: "Chilli Sauce", price: 7, category: ["food", "pantry"] },
    { id: 14, name: "Tomato Paste", price: 5, category: ["food", "pantry"] },
    { id: 15, name: "Coconut Milk", price: 8, category: ["food", "pantry"] },
    { id: 16, name: "White Bread", price: 3, category: ["food", "bakery"] },
    { id: 17, name: "Wheat Bread", price: 4, category: ["food", "bakery"] },
    { id: 18, name: "Butter Rolls", price: 5, category: ["food", "bakery"] },
    { id: 19, name: "Croissant", price: 6, category: ["food", "bakery"] },
    { id: 20, name: "Baguette", price: 4, category: ["food", "bakery"] },
    { id: 21, name: "Milk", price: 12, category: ["food", "dairy"] },
    { id: 22, name: "Butter", price: 15, category: ["food", "dairy"] },
    { id: 23, name: "Cheddar Cheese", price: 22, category: ["food", "dairy"] },
    { id: 24, name: "Yogurt", price: 8, category: ["food", "dairy"] },
    { id: 25, name: "Cream Cheese", price: 18, category: ["food", "dairy"] },
    { id: 26, name: "Eggs (12pk)", price: 14, category: ["food", "dairy"] },
    { id: 27, name: "Mozzarella", price: 20, category: ["food", "dairy"] },
    { id: 28, name: "Tomato", price: 3, category: ["food", "vegetables"] },
    { id: 29, name: "Onion", price: 2, category: ["food", "vegetables"] },
    { id: 30, name: "Carrot", price: 3, category: ["food", "vegetables"] },
    { id: 31, name: "Potato", price: 4, category: ["food", "vegetables"] },
    { id: 32, name: "Cabbage", price: 3, category: ["food", "vegetables"] },
    { id: 33, name: "Spinach", price: 4, category: ["food", "vegetables"] },
    { id: 34, name: "Bell Pepper", price: 5, category: ["food", "vegetables"] },
    { id: 35, name: "Broccoli", price: 6, category: ["food", "vegetables"] },
    { id: 36, name: "Garlic", price: 2, category: ["food", "vegetables"] },
    { id: 37, name: "Ginger", price: 3, category: ["food", "vegetables"] },
    { id: 38, name: "Apple", price: 5, category: ["food", "fruits"] },
    { id: 39, name: "Banana", price: 3, category: ["food", "fruits"] },
    { id: 40, name: "Mango", price: 8, category: ["food", "fruits"] },
    { id: 41, name: "Orange", price: 4, category: ["food", "fruits"] },
    { id: 42, name: "Watermelon", price: 12, category: ["food", "fruits"] },
    { id: 43, name: "Grapes", price: 10, category: ["food", "fruits"] },
    { id: 44, name: "Pineapple", price: 9, category: ["food", "fruits"] },
    { id: 45, name: "Chicken Breast", price: 25, category: ["food", "meat"] },
    { id: 46, name: "Chicken Wings", price: 20, category: ["food", "meat"] },
    { id: 47, name: "Beef Mince", price: 30, category: ["food", "meat"] },
    { id: 48, name: "Pork Ribs", price: 28, category: ["food", "meat"] },
    { id: 49, name: "Salmon Fillet", price: 35, category: ["food", "meat"] },
    { id: 50, name: "Shrimp", price: 32, category: ["food", "meat"] },
    { id: 51, name: "Green Tea", price: 8, category: ["drinks", "hot drinks"] },
    { id: 52, name: "Black Tea", price: 7, category: ["drinks", "hot drinks"] },
    { id: 53, name: "Instant Coffee", price: 15, category: ["drinks", "hot drinks"] },
    { id: 54, name: "Ground Coffee", price: 22, category: ["drinks", "hot drinks"] },
    { id: 55, name: "Cappuccino Mix", price: 18, category: ["drinks", "hot drinks"] },
    { id: 56, name: "Hot Chocolate", price: 16, category: ["drinks", "hot drinks"] },
    { id: 57, name: "Chai Mix", price: 12, category: ["drinks", "hot drinks"] },
    { id: 58, name: "Orange Juice", price: 10, category: ["drinks", "cold drinks"] },
    { id: 59, name: "Apple Juice", price: 9, category: ["drinks", "cold drinks"] },
    { id: 60, name: "Mango Juice", price: 11, category: ["drinks", "cold drinks"] },
    { id: 61, name: "Sparkling Water", price: 5, category: ["drinks", "cold drinks"] },
    { id: 62, name: "Still Water", price: 3, category: ["drinks", "cold drinks"] },
    { id: 63, name: "Coconut Water", price: 8, category: ["drinks", "cold drinks"] },
    { id: 64, name: "Lemonade", price: 7, category: ["drinks", "cold drinks"] },
    { id: 65, name: "Cola", price: 6, category: ["drinks", "soft drinks"] },
    { id: 66, name: "Ginger Beer", price: 7, category: ["drinks", "soft drinks"] },
    { id: 67, name: "Tonic Water", price: 5, category: ["drinks", "soft drinks"] },
    { id: 68, name: "Energy Drink", price: 9, category: ["drinks", "soft drinks"] },
    { id: 69, name: "Iced Tea Can", price: 6, category: ["drinks", "soft drinks"] },
    { id: 70, name: "Soap Bar", price: 4, category: ["other", "hygiene"] },
    { id: 71, name: "Shampoo", price: 12, category: ["other", "hygiene"] },
    { id: 72, name: "Conditioner", price: 14, category: ["other", "hygiene"] },
    { id: 73, name: "Toothpaste", price: 8, category: ["other", "hygiene"] },
    { id: 74, name: "Toothbrush", price: 5, category: ["other", "hygiene"] },
    { id: 75, name: "Hand Wash", price: 9, category: ["other", "hygiene"] },
    { id: 76, name: "Body Lotion", price: 16, category: ["other", "hygiene"] },
    { id: 77, name: "Deodorant", price: 11, category: ["other", "hygiene"] },
    { id: 78, name: "Dish Soap", price: 6, category: ["other", "cleaning"] },
    { id: 79, name: "Floor Cleaner", price: 10, category: ["other", "cleaning"] },
    { id: 80, name: "Toilet Cleaner", price: 8, category: ["other", "cleaning"] },
    { id: 81, name: "Laundry Powder", price: 18, category: ["other", "cleaning"] },
    { id: 82, name: "Fabric Softener", price: 14, category: ["other", "cleaning"] },
    { id: 83, name: "Sponge (3pk)", price: 4, category: ["other", "cleaning"] },
    { id: 84, name: "Trash Bags", price: 7, category: ["other", "cleaning"] },
    { id: 85, name: "Ballpoint Pen", price: 2, category: ["other", "stationery"] },
    { id: 86, name: "Notebook A5", price: 5, category: ["other", "stationery"] },
    { id: 87, name: "Sticky Notes", price: 4, category: ["other", "stationery"] },
    { id: 88, name: "Tape Roll", price: 3, category: ["other", "stationery"] },
    { id: 89, name: "Scissors", price: 6, category: ["other", "stationery"] },
    { id: 90, name: "Potato Chips", price: 5, category: ["food", "snacks"] },
    { id: 91, name: "Popcorn", price: 4, category: ["food", "snacks"] },
    { id: 92, name: "Chocolate Bar", price: 6, category: ["food", "snacks"] },
    { id: 93, name: "Crackers", price: 5, category: ["food", "snacks"] },
    { id: 94, name: "Peanuts", price: 4, category: ["food", "snacks"] },
    { id: 95, name: "Mixed Nuts", price: 12, category: ["food", "snacks"] },
    { id: 96, name: "Granola Bar", price: 5, category: ["food", "snacks"] },
    { id: 97, name: "Gummy Bears", price: 4, category: ["food", "snacks"] },
    { id: 98, name: "AA Batteries", price: 8, category: ["other", "misc"] },
    { id: 99, name: "Lighter", price: 3, category: ["other", "misc"] },
    { id: 100, name: "Cling Wrap", price: 5, category: ["other", "misc"] },
];

const ALL_KEY = "__all__";
const nowStr = () => new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

// ─── Icons ────────────────────────────────────────────────────────────────────

const SearchIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);
const ClearIcon = () => (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <line x1="6" y1="6" x2="18" y2="18" /><line x1="6" y1="18" x2="18" y2="6" />
    </svg>
);
const KeyboardIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <line x1="6" y1="10" x2="6" y2="10" /><line x1="9" y1="10" x2="9" y2="10" />
        <line x1="12" y1="10" x2="12" y2="10" /><line x1="15" y1="10" x2="15" y2="10" />
        <line x1="18" y1="10" x2="18" y2="10" /><line x1="6" y1="14" x2="14" y2="14" />
        <line x1="17" y1="14" x2="17" y2="14" />
    </svg>
);
const PrintIcon = () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <polyline points="6 9 6 2 18 2 18 9" />
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <rect x="6" y="14" width="12" height="8" />
    </svg>
);

// ─── Shortcut defs ─────────────────────────────────────────────────────────────

const SHORTCUTS = [
    { combo: "Ctrl K", description: "Focus search", group: "Navigation", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k", action: "focusSearch" },
    { combo: "Esc", description: "Clear search / close panel / exit", group: "Navigation", match: (e) => e.key === "Escape", action: "escape" },
    { combo: "`", description: "Cycle view: All / Category / Item", group: "Navigation", match: (e) => e.key === "`" && !e.ctrlKey && !e.metaKey, action: "cycleMode" },
    { combo: "1 – 9", description: "Jump to category 1–9", group: "Navigation", match: (e) => /^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey, action: "jumpCategory" },
    { combo: "0", description: 'Jump to "All Items"', group: "Navigation", match: (e) => e.key === "0" && !e.ctrlKey && !e.metaKey && !e.altKey, action: "jumpAllCategory" },
    { combo: "Tab", description: "Cycle focus: categories → items → bill", group: "Navigation", match: (e) => e.key === "Tab" && !e.shiftKey, action: "switchZone" },

    { combo: "↑ ↓ ← →", description: "Move highlight in category grid", group: "Category grid", match: (e, z) => z === "category" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key), action: "catMove" },
    { combo: "Enter / Space", description: "Select highlighted category", group: "Category grid", match: (e, z) => z === "category" && (e.key === "Enter" || e.key === " "), action: "catSelect" },

    { combo: "↑ ↓ ← →", description: "Move highlight in item grid", group: "Item grid", match: (e, z) => z === "grid" && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key), action: "gridMove" },
    { combo: "Enter / Space", description: "Add highlighted item to bill", group: "Item grid", match: (e, z) => z === "grid" && (e.key === "Enter" || e.key === " "), action: "gridAdd" },

    { combo: "↑ ↓", description: "Move selection in bill list", group: "Bill list", match: (e, z) => z === "bill" && ["ArrowUp", "ArrowDown"].includes(e.key), action: "billMove" },
    { combo: "Enter", description: "Edit qty of selected line", group: "Bill list", match: (e, z) => z === "bill" && e.key === "Enter" && !e.ctrlKey && !e.metaKey, action: "billEditQty" },
    { combo: "+", description: "Increase qty of selected line", group: "Bill list", match: (e) => (e.key === "+" || e.key === "=") && !e.ctrlKey && !e.metaKey, action: "incSelected" },
    { combo: "-", description: "Decrease qty of selected line", group: "Bill list", match: (e) => e.key === "-" && !e.ctrlKey && !e.metaKey, action: "decSelected" },
    { combo: "Delete / Backspace", description: "Remove selected line", group: "Bill list", match: (e) => e.key === "Delete" || e.key === "Backspace", action: "removeSelected" },

    { combo: "Ctrl D", description: "Toggle discount panel", group: "Bill actions", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "d", action: "toggleDiscount" },
    { combo: "Ctrl N", description: "Toggle note panel", group: "Bill actions", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "n", action: "toggleNote" },
    { combo: "Ctrl H", description: "Hold bill", group: "Bill actions", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "h", action: "hold" },
    { combo: "Ctrl R", description: "Toggle recall panel", group: "Bill actions", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "r", action: "toggleRecall" },
    { combo: "Ctrl Backspace", description: "Void bill", group: "Bill actions", match: (e) => (e.ctrlKey || e.metaKey) && e.key === "Backspace", action: "void" },

    { combo: "Ctrl Enter", description: "Pay", group: "Checkout", match: (e) => (e.ctrlKey || e.metaKey) && e.key === "Enter" && !e.shiftKey, action: "pay" },
    { combo: "Ctrl Shift Enter", description: "Pay & print", group: "Checkout", match: (e) => (e.ctrlKey || e.metaKey) && e.key === "Enter" && e.shiftKey, action: "payPrint" },
    { combo: "C", description: "Set payment method: Cash", group: "Checkout", match: (e) => e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey, action: "setCash" },
    { combo: "V", description: "Set payment method: Card", group: "Checkout", match: (e) => e.key.toLowerCase() === "v" && !e.ctrlKey && !e.metaKey, action: "setCard" },
    { combo: "Ctrl P", description: "Focus paid amount field", group: "Checkout", match: (e) => (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p", action: "focusPaid" },

    { combo: "?", description: "Show / hide shortcuts list", group: "General", match: (e) => e.key === "?" || (e.shiftKey && e.key === "/"), action: "toggleHelp" },
];

const SHORTCUT_GROUPS = ["Navigation", "Category grid", "Item grid", "Bill list", "Bill actions", "Checkout", "General"];
const CAT_COLS = 3;
const GRID_COLS = 8;

// ─── Receipt Modal ─────────────────────────────────────────────────────────────

function ReceiptModal({ bill, onClose }) {
    const { items, note, discount, discountAmt, subtotal, total, method, paid, balance } = bill;
    const receiptRef = useRef(null);

    const handlePrint = () => {
        const content = receiptRef.current.innerHTML;
        const win = window.open("", "_blank", "width=380,height=600");
        win.document.write(`
      <html><head><title>Receipt</title>
      <style>
        body { font-family: 'Courier New', monospace; font-size: 12px; margin: 0; padding: 16px; color: #000; }
        .center { text-align: center; }
        .bold { font-weight: bold; }
        .divider { border-top: 1px dashed #000; margin: 8px 0; }
        .row { display: flex; justify-content: space-between; }
        .large { font-size: 16px; font-weight: bold; }
        .small { font-size: 10px; color: #555; }
      </style></head><body>${content}</body></html>
    `);
        win.document.close();
        win.focus();
        win.print();
        win.close();
    };

    const receiptNo = `RCP-${Date.now().toString().slice(-6)}`;
    const now = new Date();
    const dateStr = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    return (
        <div className="fixed inset-0 z-30 bg-stone-900/50 flex items-center justify-center" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl border border-stone-200 w-[420px] max-h-[90vh] overflow-y-auto flex flex-col" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between px-5 py-4 border-b border-stone-100">
                    <div className="flex items-center gap-2">
                        <PrintIcon />
                        <span className="font-semibold text-stone-900 text-sm">Receipt Preview</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <button onClick={handlePrint} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-xs font-semibold transition-colors">
                            <PrintIcon /> Print
                        </button>
                        <button onClick={onClose} className="text-stone-400 hover:text-stone-600 text-lg leading-none">✕</button>
                    </div>
                </div>

                <div ref={receiptRef} className="px-6 py-5 font-mono text-xs text-stone-800 space-y-0.5">
                    <div className="center text-center space-y-0.5 mb-4">
                        <div className="text-base font-bold tracking-tight">POINT OF SALE</div>
                        <div className="text-stone-500">123 Main Street · Colombo</div>
                        <div className="text-stone-500">Tel: 011-234-5678</div>
                        <div className="mt-2 text-stone-400">─────────────────────</div>
                        <div className="text-stone-600">Receipt No: {receiptNo}</div>
                        <div className="text-stone-600">{dateStr} · {timeStr}</div>
                        <div className="text-stone-400">─────────────────────</div>
                    </div>

                    <div className="space-y-1.5 mb-3">
                        {items.map(item => (
                            <div key={item.id} className="flex justify-between gap-2">
                                <span className="flex-1 truncate">{item.name}</span>
                                <span className="text-stone-500 shrink-0">{item.qty} × ${item.price}</span>
                                <span className="font-semibold shrink-0 w-12 text-right">${item.price * item.qty}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-dashed border-stone-300 my-2" />

                    <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>

                    {discount && (
                        <div className="flex justify-between text-teal-700">
                            <span>Discount ({discount.type === "pct" ? `${discount.value}%` : `$${discount.value}`})</span>
                            <span>-${discountAmt.toFixed(2)}</span>
                        </div>
                    )}

                    <div className="border-t border-dashed border-stone-300 my-2" />

                    <div className="flex justify-between font-bold text-sm">
                        <span>TOTAL</span>
                        <span>${total.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between mt-1">
                        <span className="capitalize">{method}</span>
                        <span>${paid.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-teal-700">
                        <span>Change</span>
                        <span>${Math.max(0, balance).toFixed(2)}</span>
                    </div>

                    {note && (
                        <>
                            <div className="border-t border-dashed border-stone-300 my-2" />
                            <div className="text-stone-500">Note: {note}</div>
                        </>
                    )}

                    <div className="border-t border-dashed border-stone-300 my-3" />
                    <div className="text-center text-stone-500 space-y-0.5">
                        <div>Thank you for your purchase!</div>
                        <div className="text-[10px]">Goods sold are not returnable without receipt.</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// ─── Main Component ────────────────────────────────────────────────────────────

const Home = () => {
    const items = INITIAL_ITEMS;

    // Bill state
    const [billItems, setBillItems] = useState([]);
    const [billNote, setBillNote] = useState("");
    const [discount, setDiscount] = useState(null);

    // UI state
    const [selectedCat, setSelectedCat] = useState(ALL_KEY);
    const [search, setSearch] = useState("");
    const [mode, setMode] = useState("all");
    const [activePanel, setActivePanel] = useState(null);
    const [showHelp, setShowHelp] = useState(false);
    const [flashKey, setFlashKey] = useState(null);
    const [receiptData, setReceiptData] = useState(null);

    // Three-zone keyboard nav
    const [focusZone, setFocusZone] = useState("grid");
    const [catIdx, setCatIdx] = useState(0);
    const [gridIdx, setGridIdx] = useState(0);
    const [billSelIdx, setBillSelIdx] = useState(0);

    const catRefs = useRef(new Map());
    const itemRefs = useRef(new Map());
    const billRowRefs = useRef(new Map());
    const billQtyRefs = useRef(new Map());

    // Payment state
    const [method, setMethod] = useState(null);
    const [paid, setPaid] = useState(0);

    // Hold state
    const [heldBills, setHeldBills] = useState([]);

    // Panel-local state
    const [discountType, setDiscountType] = useState("pct");
    const [discountInput, setDiscountInput] = useState("");
    const [noteInput, setNoteInput] = useState("");

    const searchInputRef = useRef(null);
    const paidInputRef = useRef(null);

    // ── Derived ────────────────────────────────────────────────────────────────

    const categories = useMemo(() => {
        const seen = new Set();
        const cats = [{ key: ALL_KEY, label: "All Items" }];
        items.forEach(item => item.category.forEach(c => {
            if (!seen.has(c)) { seen.add(c); cats.push({ key: c, label: c }); }
        }));
        return cats;
    }, [items]);

    const visibleCategories = useMemo(() => {
        const q = search.trim().toLowerCase();
        if (!q || mode === "item") return categories;
        return categories.filter(c => c.key === ALL_KEY || c.label.toLowerCase().includes(q));
    }, [categories, mode, search]);

    const visibleItems = useMemo(() => {
        const q = search.trim().toLowerCase();
        let pool = selectedCat === ALL_KEY ? items : items.filter(i => i.category.includes(selectedCat));
        if (q && mode !== "category") pool = pool.filter(i => i.name.toLowerCase().includes(q));
        return pool;
    }, [items, selectedCat, mode, search]);

    // ── Bill helpers ───────────────────────────────────────────────────────────

    const addToBill = useCallback((item) => {
        setBillItems(prev => {
            const existing = prev.find(b => b.id === item.id);
            if (existing) return prev.map(b => b.id === item.id ? { ...b, qty: b.qty + 1 } : b);
            return [...prev, { ...item, qty: 1 }];
        });
    }, []);

    const inc = useCallback((id) => {
        setBillItems(prev => prev.map(b => b.id === id ? { ...b, qty: b.qty + 1 } : b));
    }, []);

    const dec = useCallback((id) => {
        setBillItems(prev => prev.map(b => b.id === id ? { ...b, qty: b.qty - 1 } : b).filter(b => b.qty > 0));
    }, []);

    const updateQty = useCallback((id, value) => {
        const qty = Number(value);
        if (isNaN(qty) || qty < 0) return;
        if (qty === 0) setBillItems(prev => prev.filter(b => b.id !== id));
        else setBillItems(prev => prev.map(b => b.id === id ? { ...b, qty } : b));
    }, []);

    const remove = useCallback((id) => {
        setBillItems(prev => prev.filter(b => b.id !== id));
    }, []);

    // ── Totals ─────────────────────────────────────────────────────────────────

    const subtotal = billItems.reduce((s, i) => s + i.price * i.qty, 0);
    const discountAmt = discount
        ? discount.type === "pct" ? Math.round(subtotal * discount.value) / 100 : Math.min(discount.value, subtotal)
        : 0;
    const total = Math.max(0, subtotal - discountAmt);
    const balance = paid - total;

    // ── Clear / Pay ────────────────────────────────────────────────────────────

    const clearBill = useCallback(() => {
        setBillItems([]); setBillNote(""); setDiscount(null);
        setMethod(null); setPaid(0); setActivePanel(null);
    }, []);

    // ── Keep a ref to all imperative helpers so runAction never goes stale ─────
    // Every function that runAction needs to call is stored here and updated
    // every render, so the stable runAction callback always reads the latest
    // version without being re-created itself.
    const actionsRef = useRef({});

    const handlePay = useCallback((print = false) => {
        const s = actionsRef.current.getState();
        if (!s.method) { alert("Select Cash or Card first"); return; }
        if (s.billItems.length === 0) { alert("Bill is empty"); return; }
        if (s.paid < s.total) { alert("Paid amount is less than total"); return; }
        if (print) {
            setReceiptData({
                items: s.billItems, note: s.billNote, discount: s.discount,
                discountAmt: s.discountAmt, subtotal: s.subtotal, total: s.total,
                method: s.method, paid: s.paid, balance: s.balance,
            });
        } else {
            alert(`Payment successful via ${s.method}!`);
        }
        actionsRef.current.clearBill();
    }, []);

    const togglePanel = useCallback((panel) => {
        setActivePanel(prev => {
            if (prev === panel) return null;
            return panel;
        });
        // Side-effects for opening a panel are handled in the effect below.
    }, []);

    // When a panel opens, seed its local state from current bill state.
    // This avoids needing discount/billNote/etc. as deps of togglePanel.
    useEffect(() => {
        if (activePanel === "discount") {
            setDiscountType(discount?.type ?? "pct");
            setDiscountInput(discount ? String(discount.value) : "");
        }
        if (activePanel === "note") {
            setNoteInput(billNote);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activePanel]);

    const applyDiscount = useCallback(() => {
        setDiscountInput(prev => {
            const val = parseFloat(prev);
            if (isNaN(val) || val <= 0) { setDiscount(null); setActivePanel(null); return prev; }
            setDiscountType(type => {
                if (type === "pct" && val > 100) { alert("Percentage cannot exceed 100"); return type; }
                setDiscount({ type, value: val });
                setActivePanel(null);
                return type;
            });
            return prev;
        });
    }, []);

    // Simpler version that reads from closure — works because applyDiscount
    // is only called from UI event handlers (never from runAction with stale state).
    // Re-write applyDiscount to read current state via a ref instead:
    const discountStateRef = useRef({ discountType, discountInput });
    discountStateRef.current = { discountType, discountInput };

    const applyDiscountFn = useCallback(() => {
        const { discountType: dtype, discountInput: dinput } = discountStateRef.current;
        const val = parseFloat(dinput);
        if (isNaN(val) || val <= 0) { setDiscount(null); setActivePanel(null); return; }
        if (dtype === "pct" && val > 100) { alert("Percentage cannot exceed 100"); return; }
        setDiscount({ type: dtype, value: val });
        setActivePanel(null);
    }, []);

    const removeDiscount = useCallback(() => { setDiscount(null); setDiscountInput(""); }, []);

    const handleVoid = useCallback(() => {
        const { billItems: bi } = actionsRef.current.getState();
        if (bi.length === 0) return;
        if (window.confirm("Void entire bill? This cannot be undone.")) actionsRef.current.clearBill();
    }, []);

    const applyNote = useCallback(() => {
        setNoteInput(prev => { setBillNote(prev.trim()); return prev; });
        setActivePanel(null);
    }, []);

    // Simpler applyNote using ref:
    const noteStateRef = useRef({ noteInput });
    noteStateRef.current = { noteInput };

    const applyNoteFn = useCallback(() => {
        setBillNote(noteStateRef.current.noteInput.trim());
        setActivePanel(null);
    }, []);

    const handleHold = useCallback(() => {
        const { billItems: bi, billNote: bn } = actionsRef.current.getState();
        if (bi.length === 0) { alert("Nothing to hold"); return; }
        setHeldBills(prev => {
            if (prev.length >= 5) { alert("Max 5 bills on hold. Recall one first."); return prev; }
            const held = { id: Date.now().toString(), items: bi, note: bn, heldAt: nowStr() };
            alert(`Bill held (${held.heldAt})`);
            return [...prev, held];
        });
        actionsRef.current.clearBill();
    }, []);

    const recallBill = useCallback((held) => {
        setBillItems(prev => {
            let merged = [...prev];
            held.items.forEach(hi => {
                const ex = merged.find(b => b.id === hi.id);
                if (ex) merged = merged.map(b => b.id === hi.id ? { ...b, qty: b.qty + hi.qty } : b);
                else merged.push(hi);
            });
            return merged;
        });
        setBillNote(prev => (!prev && held.note) ? held.note : prev);
        setHeldBills(prev => prev.filter(h => h.id !== held.id));
        setActivePanel(null);
    }, []);

    const deleteHeld = useCallback((id) => {
        setHeldBills(prev => prev.filter(h => h.id !== id));
    }, []);

    // ── Populate actionsRef every render ──────────────────────────────────────
    actionsRef.current = {
        clearBill,
        handlePay,
        handleVoid,
        handleHold,
        togglePanel,
        addToBill,
        inc,
        dec,
        remove,
        getState: () => ({ billItems, billNote, discount, discountAmt, subtotal, total, method, paid, balance }),
    };

    // ── Scroll helpers ─────────────────────────────────────────────────────────

    const scrollCatIntoView = (key) => catRefs.current.get(key)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    const scrollItemIntoView = (id) => itemRefs.current.get(id)?.scrollIntoView({ block: "nearest", inline: "nearest" });
    const scrollBillRowIntoView = (id) => billRowRefs.current.get(id)?.scrollIntoView({ block: "nearest" });
    const blurActiveQtyInput = () => { const a = document.activeElement; if (a?.dataset?.qtyInput === "true") a.blur(); };

    // ── Keyboard shortcuts ─────────────────────────────────────────────────────

    // stateRef keeps a snapshot of UI-only state (indexes, zones, etc.) for runAction.
    // All bill mutations go through actionsRef so they always use the latest setState closures.
    const stateRef = useRef({});
    stateRef.current = {
        billItems, mode, visibleCategories, visibleItems,
        activePanel, method, focusZone, catIdx, gridIdx, billSelIdx,
        search,
    };

    const flash = useCallback((action) => {
        setFlashKey(action);
        window.setTimeout(() => setFlashKey(k => k === action ? null : k), 220);
    }, []);

    const runAction = useCallback((action, e) => {
        const s = stateRef.current;
        const a = actionsRef.current;

        const targetBillItem = () => {
            if (s.billItems.length === 0) return null;
            if (s.focusZone === "bill") return s.billItems[Math.min(s.billSelIdx, s.billItems.length - 1)];
            return s.billItems[s.billItems.length - 1];
        };

        switch (action) {
            case "focusSearch":
                e.preventDefault();
                searchInputRef.current?.focus();
                break;
            case "focusPaid":
                e.preventDefault();
                paidInputRef.current?.focus();
                paidInputRef.current?.select();
                break;
            case "escape": {
                const active = document.activeElement;
                if (active?.dataset?.qtyInput === "true") { active.blur(); break; }
                if (s.activePanel) { setActivePanel(null); break; }
                if (s.search) { setSearch(""); break; }
                if (s.focusZone !== "grid") { setFocusZone("grid"); break; }
                active?.blur?.();
                break;
            }
            case "cycleMode": {
                e.preventDefault();
                const order = ["all", "category", "item"];
                setMode(order[(order.indexOf(s.mode) + 1) % order.length]);
                setSearch("");
                break;
            }
            case "jumpCategory": {
                const cat = s.visibleCategories[Number(e.key)];
                if (cat) { setSelectedCat(cat.key); setCatIdx(Number(e.key)); }
                break;
            }
            case "jumpAllCategory":
                setSelectedCat(ALL_KEY); setCatIdx(0);
                break;

            case "switchZone": {
                e.preventDefault();
                blurActiveQtyInput();
                if (s.focusZone === "grid") {
                    if (s.billItems.length === 0) { setFocusZone("category"); break; }
                    setBillSelIdx(i => Math.min(i, s.billItems.length - 1));
                    setFocusZone("bill");
                } else if (s.focusZone === "bill") {
                    setFocusZone("category");
                    setCatIdx(i => Math.min(i, Math.max(0, s.visibleCategories.length - 1)));
                } else {
                    setFocusZone("grid");
                    setGridIdx(i => Math.min(i, Math.max(0, s.visibleItems.length - 1)));
                }
                break;
            }

            case "catMove": {
                if (s.visibleCategories.length === 0) break;
                e.preventDefault();
                const count = s.visibleCategories.length;
                let next = s.catIdx;
                if (e.key === "ArrowRight" || e.key === "ArrowDown") next = Math.min(count - 1, s.catIdx + (e.key === "ArrowRight" ? 1 : CAT_COLS));
                if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(0, s.catIdx - (e.key === "ArrowLeft" ? 1 : CAT_COLS));
                setCatIdx(next);
                const cat = s.visibleCategories[next];
                if (cat) requestAnimationFrame(() => scrollCatIntoView(cat.key));
                break;
            }
            case "catSelect": {
                e.preventDefault();
                const cat = s.visibleCategories[s.catIdx];
                if (cat) setSelectedCat(cat.key);
                break;
            }

            case "gridMove": {
                if (s.visibleItems.length === 0) break;
                e.preventDefault();
                blurActiveQtyInput();
                const count = s.visibleItems.length;
                let next = s.gridIdx;
                if (e.key === "ArrowRight") next = Math.min(count - 1, s.gridIdx + 1);
                if (e.key === "ArrowLeft") next = Math.max(0, s.gridIdx - 1);
                if (e.key === "ArrowDown") next = Math.min(count - 1, s.gridIdx + GRID_COLS);
                if (e.key === "ArrowUp") next = Math.max(0, s.gridIdx - GRID_COLS);
                setGridIdx(next);
                const item = s.visibleItems[next];
                if (item) requestAnimationFrame(() => scrollItemIntoView(item.id));
                break;
            }
            case "gridAdd": {
                const item = s.visibleItems[s.gridIdx];
                if (item) { e.preventDefault(); a.addToBill(item); }
                break;
            }

            case "billMove": {
                if (s.billItems.length === 0) break;
                e.preventDefault();
                blurActiveQtyInput();
                const count = s.billItems.length;
                let next = s.billSelIdx;
                if (e.key === "ArrowDown") next = Math.min(count - 1, s.billSelIdx + 1);
                if (e.key === "ArrowUp") next = Math.max(0, s.billSelIdx - 1);
                setBillSelIdx(next);
                const row = s.billItems[next];
                if (row) requestAnimationFrame(() => scrollBillRowIntoView(row.id));
                break;
            }
            case "billEditQty": {
                e.preventDefault();
                const t = targetBillItem();
                if (!t) break;
                requestAnimationFrame(() => { const inp = billQtyRefs.current.get(t.id); if (inp) { inp.focus(); inp.select(); } });
                break;
            }

            case "toggleDiscount": e.preventDefault(); a.togglePanel("discount"); break;
            case "toggleNote": e.preventDefault(); a.togglePanel("note"); break;
            case "hold": e.preventDefault(); a.handleHold(); break;
            case "toggleRecall": e.preventDefault(); a.togglePanel("recall"); break;
            case "void": e.preventDefault(); a.handleVoid(); break;

            case "removeSelected": {
                const t = targetBillItem(); if (!t) break;
                e.preventDefault();
                if (s.focusZone === "bill") setBillSelIdx(i => Math.max(0, Math.min(i, s.billItems.length - 2)));
                a.remove(t.id);
                break;
            }
            case "incSelected": { const t = targetBillItem(); if (!t) break; e.preventDefault(); a.inc(t.id); break; }
            case "decSelected": { const t = targetBillItem(); if (!t) break; e.preventDefault(); a.dec(t.id); break; }
            case "pay": e.preventDefault(); a.handlePay(false); break;
            case "payPrint": e.preventDefault(); a.handlePay(true); break;
            case "setCash": setMethod("cash"); break;
            case "setCard": setMethod("card"); break;
            case "toggleHelp": e.preventDefault(); setShowHelp(v => !v); break;
            default: break;
        }
        flash(action);
    }, [flash]); // stable: all bill mutations via actionsRef, all UI reads via stateRef

    // Keep indices in bounds
    useEffect(() => { setCatIdx(i => Math.min(i, Math.max(0, visibleCategories.length - 1))); }, [visibleCategories]);
    useEffect(() => { setGridIdx(i => Math.min(i, Math.max(0, visibleItems.length - 1))); }, [visibleItems]);
    useEffect(() => {
        setBillSelIdx(i => Math.min(i, Math.max(0, billItems.length - 1)));
        if (billItems.length === 0 && focusZone === "bill") setFocusZone("grid");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [billItems]);

    useEffect(() => {
        const handler = (e) => {
            const target = e.target;
            const isQtyInput = target?.dataset?.qtyInput === "true";
            const isTyping = !!target && !isQtyInput && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
            if (isTyping) { if (!(e.key === "Escape" || e.ctrlKey || e.metaKey)) return; }
            const currentZone = stateRef.current.focusZone;
            for (const s of SHORTCUTS) { if (s.match(e, currentZone)) { runAction(s.action, e); break; } }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [runAction]);

    useEffect(() => {
        const active = document.activeElement;
        if (active?.dataset?.qtyInput === "true") active.blur();
    }, [focusZone]);

    // ── Render ─────────────────────────────────────────────────────────────────

    const billQtyMap = new Map(billItems.map(b => [b.id, b.qty]));
    const itemCountForCat = (key) => key === ALL_KEY ? items.length : items.filter(i => i.category.includes(key)).length;

    const ACTION_BUTTONS = [
        { key: "discount", label: "Discount", badge: discount ? (discount.type === "pct" ? `${discount.value}%` : `$${discount.value}`) : null, hint: "⌃D" },
        { key: "void", label: "Void", badge: null, hint: "⌃⌫" },
        { key: "note", label: "Note", badge: billNote ? "✓" : null, hint: "⌃N" },
        { key: "hold", label: "Hold", badge: null, hint: "⌃H" },
        { key: "recall", label: "Recall", badge: heldBills.length > 0 ? String(heldBills.length) : null, hint: "⌃R" },
    ];

    const zoneHint = (zone) => {
        if (focusZone !== zone) return null;
        if (zone === "category") return "↑↓←→ move · Enter select · Tab→items";
        if (zone === "grid") return "↑↓←→ move · Enter add · Tab→bill";
        if (zone === "bill") return "↑↓ move · Enter edit qty · Tab→cat";
        return null;
    };

    return (
        <div className="w-screen h-screen grid grid-rows-[3.25rem_1fr] bg-stone-50 font-sans">

            {receiptData && <ReceiptModal bill={receiptData} onClose={() => setReceiptData(null)} />}

            {/* TOP BAR */}
            <div className="bg-white border-b border-stone-200 flex items-center justify-between px-5">
                <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-md bg-teal-600 flex items-center justify-center shrink-0">
                        <span className="text-white text-[11px] font-bold">P</span>
                    </div>
                    <span className="text-stone-900 font-semibold text-sm tracking-tight">Point of Sale</span>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setShowHelp(v => !v)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${showHelp ? "bg-teal-600 border-teal-600 text-white" : "border-stone-200 text-stone-500 hover:text-stone-700 hover:border-stone-300"}`}
                        title="Keyboard shortcuts (?)"
                    >
                        <KeyboardIcon /> Shortcuts
                        <span className={`ml-0.5 text-[10px] px-1 py-0.5 rounded border ${showHelp ? "border-teal-400 text-teal-100" : "border-stone-200 text-stone-400"}`}>?</span>
                    </button>
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                        <span className="text-stone-400 text-xs font-medium">Register open</span>
                    </div>
                </div>
            </div>

            {/* MAIN */}
            <div className="px-5 py-3 h-full min-h-0 overflow-hidden relative">
                <div className="w-full h-full grid grid-cols-[4fr_1fr] gap-4 min-h-0">

                    {/* ── LEFT ── */}
                    <div className="grid grid-rows-[3rem_1fr] gap-3 h-full min-h-0">

                        {/* TOOLBAR */}
                        <div className="flex justify-between items-center gap-3 h-12">
                            <div className="relative w-[280px]">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"><SearchIcon /></span>
                                <input
                                    ref={searchInputRef}
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder={mode === "category" ? "Search categories..." : mode === "item" ? "Search items..." : "Search all..."}
                                    className="w-full pl-9 pr-16 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-colors"
                                />
                                {search ? (
                                    <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"><ClearIcon /></button>
                                ) : (
                                    <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-stone-300 border border-stone-200 rounded px-1.5 py-0.5 pointer-events-none">⌃K</span>
                                )}
                            </div>
                            <div className="flex bg-stone-100 rounded-lg p-1 gap-1">
                                {["all", "category", "item"].map(m => (
                                    <button key={m} onClick={() => { setMode(m); setSearch(""); }}
                                        className={`px-3.5 py-1.5 rounded-md text-xs font-medium capitalize transition-all ${mode === m ? "bg-white text-stone-900 shadow-sm" : "text-stone-500 hover:text-stone-700"}`}>
                                        {m}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* CONTENT AREA */}
                        <div className="grid grid-cols-[1fr_3fr] gap-4 h-full min-h-0">

                            {/* CATEGORY GRID */}
                            <div className={`flex flex-col h-full min-h-0 rounded-xl transition-all ${focusZone === "category" ? "ring-2 ring-teal-400 ring-offset-1" : ""}`}>
                                {focusZone === "category" && (
                                    <div className="text-[9px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-t-lg px-2 py-1 text-center leading-tight">
                                        {zoneHint("category")}
                                    </div>
                                )}
                                <div className="grid grid-cols-3 auto-rows-[5rem] gap-2 overflow-y-auto h-full min-h-0 content-start pr-1">
                                    {visibleCategories.map((cat, idx) => {
                                        const isCatHighlighted = focusZone === "category" && idx === catIdx;
                                        return (
                                            <button
                                                key={cat.key}
                                                ref={el => { if (el) catRefs.current.set(cat.key, el); else catRefs.current.delete(cat.key); }}
                                                onClick={() => { setSelectedCat(cat.key); setCatIdx(idx); setFocusZone("category"); }}
                                                className={`relative rounded-xl border flex flex-col items-center justify-center p-1.5 text-center transition-all ${isCatHighlighted ? "ring-2 ring-teal-500 ring-offset-1" : ""
                                                    } ${selectedCat === cat.key ? "bg-teal-600 border-teal-600 shadow-sm" : "bg-white border-stone-200 hover:border-teal-300 hover:bg-teal-50/60"
                                                    }`}
                                            >
                                                {idx >= 1 && idx <= 9 && (
                                                    <span className={`absolute top-1 left-1.5 text-[9px] font-semibold tabular-nums ${selectedCat === cat.key ? "text-teal-100" : "text-stone-300"}`}>{idx}</span>
                                                )}
                                                <span className={`text-[11px] font-semibold leading-tight capitalize ${selectedCat === cat.key ? "text-white" : "text-stone-700"}`}>{cat.label}</span>
                                                <span className={`text-[10px] mt-0.5 ${selectedCat === cat.key ? "text-teal-100" : "text-stone-400"}`}>{itemCountForCat(cat.key)} items</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* RIGHT: items + action row */}
                            <div className="grid grid-rows-[1fr_auto] gap-3 h-full min-h-0">

                                {/* ITEM GRID */}
                                <div className={`flex flex-col h-full min-h-0 rounded-xl transition-all ${focusZone === "grid" ? "ring-2 ring-teal-400 ring-offset-1" : ""}`}>
                                    {focusZone === "grid" && (
                                        <div className="text-[9px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-t-lg px-2 py-1 text-center leading-tight">
                                            {zoneHint("grid")}
                                        </div>
                                    )}
                                    <div className="grid grid-cols-8 auto-rows-[5rem] gap-2 overflow-y-auto h-full min-h-0 content-start p-2">
                                        {visibleItems.length === 0 ? (
                                            <div className="col-span-8 flex items-center justify-center text-stone-400 text-sm">No items found</div>
                                        ) : (
                                            visibleItems.map((item, idx) => {
                                                const qty = billQtyMap.get(item.id);
                                                const isHighlighted = focusZone === "grid" && idx === gridIdx;
                                                return (
                                                    <button
                                                        key={item.id}
                                                        ref={el => { if (el) itemRefs.current.set(item.id, el); else itemRefs.current.delete(item.id); }}
                                                        onClick={() => { setGridIdx(idx); setFocusZone("grid"); addToBill(item); }}
                                                        className={`relative rounded-xl border flex flex-col items-center justify-center p-1.5 text-center transition-all ${isHighlighted ? "ring-2 ring-teal-500 ring-offset-1" : ""
                                                            } ${qty ? "bg-teal-50 border-teal-400 shadow-sm" : "bg-white border-stone-200 hover:border-teal-300 hover:bg-stone-50"}`}
                                                    >
                                                        {qty && (
                                                            <span className="absolute -top-1.5 -right-1.5 bg-teal-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm">{qty}</span>
                                                        )}
                                                        <span className="text-stone-800 text-[10px] font-medium leading-tight">{item.name}</span>
                                                        <span className="text-teal-700 text-[10px] font-semibold mt-0.5 tabular-nums">${item.price}</span>
                                                    </button>
                                                );
                                            })
                                        )}
                                    </div>
                                </div>

                                {/* ACTION ROW + PANELS */}
                                <div className="flex flex-col gap-2">

                                    {activePanel === "discount" && (
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3">
                                            <span className="text-sm font-medium text-amber-900 shrink-0">Discount</span>
                                            <div className="flex gap-1">
                                                {["pct", "flat"].map(t => (
                                                    <button key={t} onClick={() => setDiscountType(t)}
                                                        className={`px-2.5 py-1 rounded-md text-xs font-medium border transition-colors ${discountType === t ? "bg-amber-500 text-white border-amber-500" : "border-amber-300 text-amber-700 hover:bg-amber-100"}`}>
                                                        {t === "pct" ? "%" : "$"}
                                                    </button>
                                                ))}
                                            </div>
                                            <input type="number" min="0" value={discountInput} onChange={e => setDiscountInput(e.target.value)}
                                                placeholder={discountType === "pct" ? "e.g. 10" : "e.g. 5"}
                                                className="w-24 px-2.5 py-1 border border-amber-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                                                onKeyDown={e => e.key === "Enter" && applyDiscountFn()} autoFocus />
                                            <button onClick={applyDiscountFn} className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-md text-sm font-medium transition-colors">Apply</button>
                                            {discount && <button onClick={removeDiscount} className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-md text-sm font-medium transition-colors">Remove</button>}
                                            <button onClick={() => setActivePanel(null)} className="ml-auto text-amber-400 hover:text-amber-700 text-lg leading-none">✕</button>
                                        </div>
                                    )}

                                    {activePanel === "note" && (
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-3">
                                            <span className="text-sm font-medium text-amber-900 shrink-0">Note</span>
                                            <input type="text" value={noteInput} onChange={e => setNoteInput(e.target.value)}
                                                placeholder="Add a note for this bill..."
                                                className="flex-1 px-2.5 py-1 border border-amber-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/40"
                                                onKeyDown={e => e.key === "Enter" && applyNoteFn()} autoFocus />
                                            <button onClick={applyNoteFn} className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white rounded-md text-sm font-medium transition-colors">Save</button>
                                            {billNote && (
                                                <button onClick={() => { setBillNote(""); setNoteInput(""); setActivePanel(null); }}
                                                    className="px-3 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-md text-sm font-medium transition-colors">
                                                    Clear
                                                </button>
                                            )}
                                            <button onClick={() => setActivePanel(null)} className="ml-auto text-amber-400 hover:text-amber-700 text-lg leading-none">✕</button>
                                        </div>
                                    )}

                                    {activePanel === "recall" && (
                                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-medium text-amber-900">Held bills</span>
                                                <button onClick={() => setActivePanel(null)} className="text-amber-400 hover:text-amber-700 text-lg leading-none">✕</button>
                                            </div>
                                            {heldBills.length === 0 ? (
                                                <p className="text-amber-500/70 text-xs">No bills on hold</p>
                                            ) : (
                                                <div className="flex flex-col gap-2">
                                                    {heldBills.map(h => (
                                                        <div key={h.id} className="flex items-center gap-2 bg-white border border-amber-200 rounded-lg px-3 py-2">
                                                            <div className="flex-1 min-w-0">
                                                                <span className="text-xs font-medium text-stone-800">{h.items.length} item{h.items.length !== 1 ? "s" : ""} · ${h.items.reduce((s, i) => s + i.price * i.qty, 0)}</span>
                                                                {h.note && <span className="ml-2 text-xs text-amber-600">"{h.note}"</span>}
                                                                <span className="ml-2 text-xs text-stone-400">held {h.heldAt}</span>
                                                            </div>
                                                            <button onClick={() => recallBill(h)} className="px-2.5 py-1 bg-teal-600 hover:bg-teal-700 text-white rounded-md text-xs font-medium shrink-0 transition-colors">Recall</button>
                                                            <button onClick={() => deleteHeld(h.id)} className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-md text-xs font-medium shrink-0 transition-colors">Delete</button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Action buttons row */}
                                    <div className="grid grid-cols-5 gap-2 h-[3.75rem]">
                                        {ACTION_BUTTONS.map(({ key, label, badge, hint }) => {
                                            const isVoid = key === "void";
                                            const isActive = activePanel === key;
                                            const isFlashing = flashKey === key
                                                || (key === "hold" && flashKey === "hold")
                                                || (key === "void" && flashKey === "void")
                                                || (key === "discount" && flashKey === "toggleDiscount")
                                                || (key === "note" && flashKey === "toggleNote")
                                                || (key === "recall" && flashKey === "toggleRecall");
                                            return (
                                                <button key={key}
                                                    onClick={() => isVoid ? handleVoid() : key === "hold" ? handleHold() : togglePanel(key)}
                                                    className={`relative rounded-xl text-sm font-semibold border transition-colors ${isFlashing ? "ring-2 ring-teal-400" : ""} ${isActive ? "bg-amber-500 border-amber-500 text-white shadow-sm"
                                                            : isVoid ? "bg-white border-red-200 text-red-600 hover:bg-red-50"
                                                                : "bg-white border-stone-200 text-stone-700 hover:border-amber-300 hover:bg-amber-50"
                                                        }`}>
                                                    {label}
                                                    <span className={`block text-[9px] font-normal mt-0.5 ${isActive ? "text-amber-100" : isVoid ? "text-red-300" : "text-stone-300"}`}>{hint}</span>
                                                    {badge && (
                                                        <span className="absolute -top-1.5 -right-1.5 bg-teal-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none min-w-[1rem] text-center shadow-sm">{badge}</span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT PANEL ── */}
                    <div className="grid grid-rows-[4fr_2fr] h-full min-h-0 gap-3">

                        {/* BILL */}
                        <div className={`bg-white border rounded-xl p-3 overflow-y-auto shadow-sm transition-all ${focusZone === "bill" ? "border-teal-400 ring-2 ring-teal-400 ring-offset-1" : "border-stone-200"}`}>
                            <div className="flex justify-between items-center mb-2">
                                <div className="flex items-center gap-2">
                                    <span className="font-semibold text-sm text-stone-800">Current Order</span>
                                    {focusZone === "bill" && billItems.length > 0 && (
                                        <span className="text-[9px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded px-1.5 py-0.5">
                                            {zoneHint("bill")}
                                        </span>
                                    )}
                                </div>
                                {billItems.length > 0 && <button onClick={clearBill} className="text-[11px] text-red-500 hover:text-red-600 font-medium">Clear all</button>}
                            </div>

                            {billNote && (
                                <div className="flex items-center gap-1.5 mb-2 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5">
                                    <span className="text-amber-600 text-[10px] shrink-0">Note</span>
                                    <span className="text-amber-800 text-[11px] flex-1 truncate">{billNote}</span>
                                </div>
                            )}

                            {billItems.length === 0 ? (
                                <div className="flex flex-col items-center justify-center text-center mt-10 gap-1">
                                    <p className="text-stone-400 text-xs">No items yet</p>
                                    <p className="text-stone-300 text-[11px]">Tap an item to add it to the order</p>
                                </div>
                            ) : (
                                billItems.map((item, idx) => {
                                    const isSelected = focusZone === "bill" && idx === billSelIdx;
                                    return (
                                        <div key={item.id}
                                            ref={el => { if (el) billRowRefs.current.set(item.id, el); else billRowRefs.current.delete(item.id); }}
                                            onClick={() => { setBillSelIdx(idx); setFocusZone("bill"); }}
                                            className={`py-2.5 px-1.5 -mx-1.5 rounded-lg cursor-pointer transition-colors ${idx !== billItems.length - 1 ? "border-b border-stone-100" : ""} ${isSelected ? "bg-teal-50 ring-1 ring-inset ring-teal-400" : "hover:bg-stone-50"}`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-medium text-stone-800">{item.name}</span>
                                                <button onClick={e => { e.stopPropagation(); remove(item.id); }} className="text-stone-300 hover:text-red-500 text-xs font-bold leading-none transition-colors">✕</button>
                                            </div>
                                            <div className="flex justify-between items-center mt-1.5">
                                                <span className="text-xs text-stone-400 tabular-nums">${item.price} each</span>
                                                <div className="flex items-center gap-1.5 bg-stone-100 rounded-full px-1 py-0.5">
                                                    <button onClick={e => { e.stopPropagation(); dec(item.id); }} className="w-5 h-5 rounded-full bg-white hover:bg-stone-50 border border-stone-200 text-stone-600 text-sm flex items-center justify-center transition-colors">−</button>
                                                    <input data-qty-input="true"
                                                        ref={el => { if (el) billQtyRefs.current.set(item.id, el); else billQtyRefs.current.delete(item.id); }}
                                                        className="w-7 text-center text-xs bg-transparent tabular-nums focus:outline-none focus:ring-1 focus:ring-teal-400 focus:bg-white focus:rounded"
                                                        value={item.qty} onClick={e => e.stopPropagation()} onChange={e => updateQty(item.id, e.target.value)}
                                                        onKeyDown={e => { if (e.key === "Enter" || e.key === "Escape") e.target.blur(); }} />
                                                    <button onClick={e => { e.stopPropagation(); inc(item.id); }} className="w-5 h-5 rounded-full bg-white hover:bg-stone-50 border border-stone-200 text-stone-600 text-sm flex items-center justify-center transition-colors">+</button>
                                                </div>
                                            </div>
                                            <div className="text-right text-xs font-semibold text-stone-900 mt-1 tabular-nums">${item.price * item.qty}</div>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        {/* PAYMENT */}
                        <div className="bg-white border border-stone-200 rounded-xl p-4 flex flex-col gap-2 shadow-sm">
                            <div className="flex justify-between text-xs text-stone-500">
                                <span>Subtotal</span><span className="tabular-nums">${subtotal}</span>
                            </div>
                            {discount && (
                                <div className="flex justify-between text-xs text-teal-600">
                                    <span>Discount ({discount.type === "pct" ? `${discount.value}%` : `$${discount.value}`})</span>
                                    <span className="tabular-nums">-${discountAmt.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between items-baseline border-t border-stone-100 pt-2">
                                <span className="text-[11px] font-medium text-stone-400 uppercase tracking-wide">Total</span>
                                <span className="text-2xl font-bold text-stone-900 tabular-nums">${total.toFixed(2)}</span>
                            </div>
                            <div className="relative mt-0.5">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-sm">$</span>
                                <input ref={paidInputRef} type="number"
                                    value={paid === 0 ? "" : paid}
                                    onChange={e => setPaid(e.target.value === "" ? 0 : Number(e.target.value))}
                                    onFocus={e => e.target.select()}
                                    className="w-full pl-7 pr-14 py-2 text-sm text-stone-900 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-colors"
                                    placeholder="Paid amount" />
                                <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-stone-300 border border-stone-200 rounded px-1.5 py-0.5 pointer-events-none">⌃P</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-stone-500">{balance < 0 ? "Amount due" : "Change due"}</span>
                                <span className={`font-semibold tabular-nums ${balance < 0 ? "text-red-600" : "text-teal-600"}`}>${Math.abs(balance).toFixed(2)}</span>
                            </div>
                            <div className="flex bg-stone-100 rounded-lg p-1 gap-1">
                                {["cash", "card"].map(m => (
                                    <button key={m} onClick={() => setMethod(m)}
                                        className={`flex-1 py-1.5 rounded-md text-sm capitalize font-medium transition-all relative ${method === m ? "bg-teal-600 text-white shadow-sm" : "text-stone-500 hover:text-stone-700"}`}>
                                        {m}
                                        <span className={`ml-1.5 text-[9px] font-normal ${method === m ? "text-teal-100" : "text-stone-300"}`}>{m === "cash" ? "(C)" : "(V)"}</span>
                                    </button>
                                ))}
                            </div>
                            <button onClick={() => handlePay(false)} className="bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                                Pay <span className="text-[10px] font-normal text-teal-100">⌃⏎</span>
                            </button>
                            <button onClick={() => handlePay(true)} className="border border-teal-600 text-teal-700 hover:bg-teal-50 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                                Pay & Print <span className="text-[10px] font-normal text-teal-400">⌃⇧⏎</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* KEYBOARD SHORTCUTS OVERLAY */}
                {showHelp && (
                    <div className="absolute inset-0 z-20 bg-stone-900/30 flex items-center justify-center" onClick={() => setShowHelp(false)}>
                        <div className="bg-white rounded-2xl shadow-xl border border-stone-200 w-[680px] max-h-[80%] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-2"><KeyboardIcon /><span className="font-semibold text-stone-900">Keyboard shortcuts</span></div>
                                <button onClick={() => setShowHelp(false)} className="text-stone-400 hover:text-stone-600 text-lg leading-none">✕</button>
                            </div>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                                {SHORTCUT_GROUPS.map(group => (
                                    <div key={group}>
                                        <p className="text-[11px] font-semibold text-stone-400 uppercase tracking-wide mb-2">{group}</p>
                                        <div className="flex flex-col gap-1.5">
                                            {SHORTCUTS.filter(s => s.group === group).map(s => (
                                                <div key={s.action} className="flex justify-between items-center gap-3">
                                                    <span className="text-xs text-stone-600">{s.description}</span>
                                                    <span className="text-[10px] font-mono text-stone-500 bg-stone-100 border border-stone-200 rounded px-1.5 py-0.5 whitespace-nowrap">{s.combo}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-stone-400 mt-5 pt-4 border-t border-stone-100">
                                Tab cycles focus: <span className="font-mono bg-stone-100 border border-stone-200 rounded px-1 py-0.5">items → bill → categories → items</span>.
                                Shortcuts disabled while typing except Esc and Ctrl-combos. Press <span className="font-mono bg-stone-100 border border-stone-200 rounded px-1 py-0.5">?</span> to toggle.
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;