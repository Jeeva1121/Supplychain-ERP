import React, { useState, useEffect } from 'react';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    BarChart3,
    Settings,
    Bell,
    Search,
    TrendingUp,
    AlertTriangle,
    ArrowUpRight,
    ArrowDownRight,
    Zap,
    Globe,
    MapPin,
    Truck,
    Layers,
    Calendar,
    Filter,
    Plus,
    RefreshCcw,
    IndianRupee,
    Activity,
    Users,
    FileText,
    MessageSquare,
    HelpCircle,
    ChevronRight,
    ChevronLeft,
    Layout,
    Cpu,
    PieChart,
    CreditCard,
    Wallet,
    Send,
    Download,
    MoreHorizontal,
    ArrowRight
} from 'lucide-react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    LineChart,
    Line,
    Cell,
    RadialBarChart,
    RadialBar
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// --- Indian Context Mock Data ---
const performanceData = [
    { name: 'Mon', revenue: 45000, forecast: 48000 },
    { name: 'Tue', revenue: 52000, forecast: 50000 },
    { name: 'Wed', revenue: 38000, forecast: 42000 },
    { name: 'Thu', revenue: 64000, forecast: 60000 },
    { name: 'Fri', revenue: 78000, forecast: 75000 },
    { name: 'Sat', revenue: 92000, forecast: 85000 },
    { name: 'Sun', revenue: 32000, forecast: 40000 },
];

const inventoryDistribution = [
    { name: 'Electronic', value: 85, fill: '#4f46e5' },
    { name: 'Textile', value: 65, fill: '#818cf8' },
    { name: 'Auto Parts', value: 45, fill: '#cbd5e1' },
];

const IndianCities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad"];

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState('report');
    const [mounted, setMounted] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showRegionalFlux, setShowRegionalFlux] = useState(false);
    const [showDetailedRepo, setShowDetailedRepo] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const [isAddingCard, setIsAddingCard] = useState(false);
    const [newCardData, setNewCardData] = useState({ holder: '', type: 'Fleet' });

    // --- Invoice Creation State ---
    const [invoiceCustomer, setInvoiceCustomer] = useState({
        name: 'John Smith',
        email: 'john_s@gmail.com',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
    });
    const [invoiceItems, setInvoiceItems] = useState([
        { id: 1, name: 'Summer 2K23 T-shirt', price: 125000, qty: 1, tax: 10, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=shirt' }
    ]);
    const [invoiceSubject, setInvoiceSubject] = useState('Service per June 2023');
    const [invoiceDueDate, setInvoiceDueDate] = useState('10 November 2023');
    const [invoiceCurrency, setInvoiceCurrency] = useState('IDR - Indonesian Rupiah');
    const [invoiceDiscountActive, setInvoiceDiscountActive] = useState(true);
    const [invoiceCouponActive, setInvoiceCouponActive] = useState(false);
    const [invoiceDiscountTitle, setInvoiceDiscountTitle] = useState('Summer Sale 10th');
    const [invoiceDiscountPercent, setInvoiceDiscountPercent] = useState(10);
    const [isProcessingInvoice, setIsProcessingInvoice] = useState(false);

    // Ledger States
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Revenue Sync', desc: 'Q4 projections updated via AI nodes', time: '2m ago', type: 'success' },
        { id: 2, title: 'Inventory Alert', desc: 'Low stock detected in Hub B1 (Textiles)', time: '15m ago', type: 'warning' },
        { id: 3, title: 'Fleet Outlier', desc: 'Vehicle DL-02-RX detected off-route', time: '1h ago', type: 'error' },
    ]);

    const [fleetCards, setFleetCards] = useState([
        { id: 1, number: '2213 4563 6789 6457', holder: 'Logistics Hub B2', color: 'bg-slate-900', secondaryColor: 'bg-primary/20' }
    ]);

    const [transactions, setTransactions] = useState([
        { name: 'Indian Oil - Fuel', date: 'Dec 26, 2024 • 09:15 AM', amount: -14520.15, icon: Zap, color: 'bg-rose-50 text-rose-500' },
        { name: 'NHAI FASTag - Refill', date: 'Dec 24, 2024 • 04:45 PM', amount: 25000.00, icon: Layers, color: 'bg-emerald-50 text-emerald-500' },
        { name: 'Ashok Leyland - Service', date: 'Dec 22, 2024 • 11:35 AM', amount: -65800.50, icon: Settings, color: 'bg-indigo-50 text-indigo-500' },
    ]);

    const [invoices, setInvoices] = useState([
        { date: '27 Dec 2024 • 10:45', id: 'INV-DD-902', type: 'Fleet Maintenance', status: 'Approved', amount: 12450.00, color: 'emerald' },
        { date: '26 Dec 2024 • 14:20', id: 'INV-DD-881', type: 'Customs Duty', status: 'Pending', amount: 45000.00, color: 'amber' },
        { date: '25 Dec 2024 • 09:30', id: 'INV-DD-756', type: 'Fuel Procurement', status: 'Approved', amount: 8900.25, color: 'emerald' },
    ]);

    const handleAddCard = (e: React.FormEvent) => {
        e.preventDefault();
        const colors = [
            { main: 'bg-indigo-950', sec: 'bg-indigo-500/20' },
            { main: 'bg-emerald-950', sec: 'bg-emerald-500/20' },
            { main: 'bg-slate-900', sec: 'bg-blue-500/20' }
        ];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const newCard = {
            id: Date.now(),
            number: `${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`,
            holder: newCardData.holder || 'Unnamed Hub',
            color: randomColor.main,
            secondaryColor: randomColor.sec
        };
        setFleetCards([...fleetCards, newCard]);
        setIsAddingCard(false);
        setNewCardData({ holder: '', type: 'Fleet' });

        // Add notification
        setNotifications([{
            id: Date.now(),
            title: 'Card Activated',
            desc: `New fleet card issued to ${newCard.holder}`,
            time: 'Just now',
            type: 'success'
        }, ...notifications]);
    };

    useEffect(() => {
        setMounted(true);
    }, []);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(val);
    };

    if (!mounted) return null;

    return (
        <div className="flex h-screen bg-[#f8f9fc] text-slate-800 font-outfit overflow-hidden">
            {/* Sidebar */}
            <aside className="w-[280px] bg-white border-r border-slate-200 flex flex-col p-8 shrink-0 relative z-30">
                <div className="flex items-center gap-4 mb-10">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                        <Layout className="text-white" size={24} />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 tracking-tight leading-none">DealDeck</h1>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">ERP Intelligence</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-8">
                    {/* MENU Category */}
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 px-4">MENU</p>
                        {[
                            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                            { id: 'report', icon: BarChart3, label: 'Report' },
                            { id: 'products', icon: Package, label: 'Products' },
                            { id: 'consumer', icon: Users, label: 'Consumer' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`sidebar-item w-full ${activeTab === item.id ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* FINANCIAL Category */}
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 px-4">FINANCIAL</p>
                        {[
                            { id: 'transactions', icon: CreditCard, label: 'Transactions' },
                            { id: 'invoices', icon: FileText, label: 'Invoices' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`sidebar-item w-full ${activeTab === item.id ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* TOOLS Category */}
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-4 px-4">TOOLS</p>
                        {[
                            { id: 'settings', icon: Settings, label: 'Settings' },
                            { id: 'feedback', icon: MessageSquare, label: 'Feedback' },
                            { id: 'help', icon: HelpCircle, label: 'Help' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`sidebar-item w-full ${activeTab === item.id ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}
                            >
                                <item.icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Top Navigation */}
                <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 relative z-20">
                    <div className="flex items-center gap-6">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search Consignments..."
                                className="w-[320px] bg-slate-50 border-none rounded-2xl py-2.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/10 transition-all font-medium"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-slate-500 text-xs font-bold border border-slate-100 italic">
                            <Calendar size={14} className="text-primary" />
                            {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </div>
                    </div>

                    <div className="flex items-center gap-5">
                        <button
                            onClick={() => setShowRegionalFlux(!showRegionalFlux)}
                            className={`w-11 h-11 flex items-center justify-center rounded-2xl transition-all border border-slate-100 ${showRegionalFlux ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-white text-slate-500 hover:text-primary'}`}
                            title={showRegionalFlux ? "Hide Regional Flux" : "Show Regional Flux"}
                        >
                            {showRegionalFlux ? <ChevronRight size={20} /> : <Zap size={20} />}
                        </button>
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className={`relative w-11 h-11 flex items-center justify-center rounded-2xl transition-all border border-slate-100 ${showNotifications ? 'bg-error text-white shadow-lg shadow-error/20' : 'bg-slate-50 text-slate-500 hover:text-primary'}`}
                        >
                            <Bell size={20} />
                            {notifications.length > 0 && (
                                <span className={`absolute top-3 right-3 w-2.5 h-2.5 rounded-full border-2 border-white ${showNotifications ? 'bg-white' : 'bg-error'}`}></span>
                            )}
                        </button>
                        <div className="h-10 w-[1px] bg-slate-200 mx-2"></div>
                        <div className="flex items-center gap-4 pl-2 group cursor-pointer">
                            <div className="text-right">
                                <p className="text-sm font-bold text-slate-900 group-hover:text-primary transition-colors">Ferra Alexandra</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Admin Store</p>
                            </div>
                            <div className="w-12 h-12 rounded-2xl border-2 border-primary/10 p-1 group-hover:border-primary/30 transition-all">
                                <img className="w-full h-full rounded-xl object-cover" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ferra" alt="Avatar" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Scrollable View Container */}
                <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar scroll-smooth overflow-x-hidden">
                    <AnimatePresence mode="wait">
                        {(activeTab === 'report' || activeTab === 'dashboard') && (
                            <motion.div
                                key="report"
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                variants={{
                                    hidden: { opacity: 0 },
                                    visible: {
                                        opacity: 1,
                                        transition: {
                                            staggerChildren: 0.1,
                                            duration: 0.4
                                        }
                                    },
                                    exit: { opacity: 0 }
                                }}
                                className="w-full space-y-6 pb-6 max-w-full"
                            >
                                {/* Dashboard Hero Card */}
                                <motion.div
                                    variants={{ hidden: { opacity: 0, y: 5 }, visible: { opacity: 1, y: 0 } }}
                                    className="flex justify-between items-end"
                                >
                                    <div>
                                        <h2 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">Sales Report</h2>
                                        <p className="text-slate-500 font-medium text-[11px] mt-0.5">{new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl text-slate-600 font-bold text-sm shadow-soft hover:shadow-premium transition-all">
                                            <Filter size={18} />
                                            Filter
                                        </button>
                                        <button onClick={() => setActiveTab('invoices')} className="gradient-btn flex items-center gap-2">
                                            <Plus size={18} />
                                            Create Invoice
                                        </button>
                                    </div>
                                </motion.div>

                                {/* KPI Grid */}
                                <motion.div
                                    variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.05 } } }}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                                >
                                    {[
                                        { label: 'Total Sales', value: 612917, change: '+2.08%', icon: Layout, up: true, color: 'bg-primary', trend: 'Products vs last month' },
                                        { label: 'Total Orders', value: '34.760', change: '+12.4%', icon: FileText, up: true, color: 'bg-white text-slate-400 border border-slate-100 shadow-sm', trend: 'Orders vs last month' },
                                        { label: 'Visitor', value: '14.987', change: '-2.08%', icon: Users, up: false, color: 'bg-white text-slate-400 border border-slate-100 shadow-sm', trend: 'Users vs last month' },
                                        { label: 'Total Sold Products', value: '12.987', change: '+12.1%', icon: Truck, up: true, color: 'bg-white text-slate-400 border border-slate-100 shadow-sm', trend: 'Products vs last month' },
                                    ].map((stat, i) => (
                                        <motion.div
                                            key={i}
                                            variants={{ hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } }}
                                            className={`premium-card flex flex-col justify-between min-h-[125px] py-4 px-5 ${stat.label === 'Total Sales' ? 'bg-primary text-white border-none shadow-premium' : ''}`}
                                        >
                                            <div className="flex justify-between items-start">
                                                <div className={`p-2 rounded-xl ${stat.label === 'Total Sales' ? 'bg-white/20' : 'bg-slate-50 text-slate-400'}`}>
                                                    <stat.icon size={18} />
                                                </div>
                                                <div className={`flex items-center gap-1 font-bold text-[9px] px-2 py-0.5 rounded-full ${stat.up ? (stat.label === 'Total Sales' ? 'bg-emerald-400/20 text-emerald-300' : 'bg-emerald-50 text-emerald-500') : (stat.label === 'Total Sales' ? 'bg-rose-400/20 text-rose-300' : 'bg-rose-50 text-rose-500')}`}>
                                                    {stat.change}
                                                </div>
                                            </div>
                                            <div className="mt-3">
                                                <p className={`text-[9px] font-bold uppercase tracking-widest leading-none mb-1.5 ${stat.label === 'Total Sales' ? 'text-white/70' : 'text-slate-400'}`}>{stat.label}</p>
                                                <h4 className={`text-xl font-bold tracking-tight leading-none mb-1.5 ${stat.label === 'Total Sales' ? 'text-white' : 'text-slate-900'}`}>
                                                    {typeof stat.value === 'number' ? formatCurrency(stat.value) : stat.value}
                                                </h4>
                                                <p className={`text-[9px] font-medium opacity-80 ${stat.label === 'Total Sales' ? 'text-white/60' : 'text-slate-400'}`}>{stat.trend}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </motion.div>

                                {/* Charts Area */}
                                <motion.div
                                    variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                                    className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                                >
                                    {/* Main Line Chart */}
                                    <div className="lg:col-span-2 premium-card">
                                        <div className="flex justify-between items-center mb-6">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900">Customer Habbits</h3>
                                                <p className="text-[10px] font-bold text-slate-400 mt-1">Track your customer habbits.</p>
                                            </div>
                                            <div className="flex items-center gap-4 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                                                <button className="px-4 py-1.5 text-[10px] font-bold text-slate-500 hover:text-primary transition-colors">Daily</button>
                                                <button className="px-4 py-1.5 text-[10px] font-bold bg-white text-primary rounded-lg shadow-sm">Monthly</button>
                                                <button className="px-4 py-1.5 text-[10px] font-bold text-slate-500 hover:text-primary transition-colors">Yearly</button>
                                            </div>
                                        </div>
                                        <div className="h-[320px] w-full">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={performanceData} margin={{ top: 10, right: 0, left: -25, bottom: 0 }}>
                                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} dy={10} />
                                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                                                    <Tooltip
                                                        cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }}
                                                        contentStyle={{
                                                            background: '#1e293b',
                                                            border: 'none',
                                                            borderRadius: '12px',
                                                            boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                                                            padding: '10px 14px'
                                                        }}
                                                        itemStyle={{ color: '#fff', fontSize: '11px', fontWeight: 600 }}
                                                    />
                                                    <Bar dataKey="revenue" fill="#4f46e5" radius={[6, 6, 0, 0]} barSize={24} />
                                                    <Bar dataKey="forecast" fill="#cbd5e1" radius={[6, 6, 0, 0]} barSize={24} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Circular/Radial Distribution */}
                                    <div className="premium-card flex flex-col justify-between p-6 overflow-hidden">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-bold text-slate-900 leading-tight">Product Statistic</h3>
                                                <p className="text-[10px] font-bold text-slate-400 mt-0.5 uppercase tracking-wide">Channel Distribution</p>
                                            </div>
                                            <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400 border border-slate-100 shadow-sm">
                                                <PieChart size={16} />
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col items-center justify-center relative my-6 min-h-[200px]">
                                            <div className="h-[220px] w-full scale-110">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <RadialBarChart
                                                        innerRadius="72%"
                                                        outerRadius="100%"
                                                        barSize={10}
                                                        data={inventoryDistribution}
                                                        startAngle={90}
                                                        endAngle={450}
                                                    >
                                                        <RadialBar
                                                            background={{ fill: '#f1f5f9' }}
                                                            dataKey="value"
                                                            cornerRadius={20}
                                                            animationDuration={1500}
                                                        />
                                                    </RadialBarChart>
                                                </ResponsiveContainer>
                                            </div>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none pb-2">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Total</p>
                                                <p className="text-3xl font-black text-slate-900 leading-none">9.829</p>
                                                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-black text-emerald-500 bg-emerald-50/80 px-2.5 py-1 rounded-full border border-emerald-100/50 shadow-sm">
                                                    <ArrowUpRight size={10} strokeWidth={3} />
                                                    5.34%
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-1.5 pt-4 border-t border-slate-50">
                                            {[
                                                { name: 'Electronic', icon: Cpu, val: 2487, change: '+1.8%', color: '#4f46e5' },
                                                { name: 'Textile', icon: Layers, val: 1828, change: '+2.3%', color: '#818cf8' },
                                                { name: 'Auto Parts', icon: Truck, val: 1463, change: '-1.04%', color: '#94a3b8' },
                                            ].map((item, idx) => (
                                                <div key={idx} className="flex justify-between items-center group px-3 py-2 hover:bg-slate-50/80 rounded-2xl transition-all cursor-pointer">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-9 h-9 rounded-xl flex items-center justify-center transition-all group-hover:shadow-lg group-hover:shadow-slate-200/50" style={{ backgroundColor: `${item.color}15` }}>
                                                            <item.icon size={16} style={{ color: item.color }} />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="text-[11px] font-black text-slate-600 group-hover:text-slate-900 transition-colors uppercase tracking-tight">{item.name}</span>
                                                            <span className="text-[9px] font-bold text-slate-400">Inventory Sync</span>
                                                        </div>
                                                    </div>
                                                    <div className="flex flex-col items-end">
                                                        <span className="text-sm font-black text-slate-900">{item.val.toLocaleString()}</span>
                                                        <div className={`flex items-center gap-0.5 text-[10px] font-black ${item.change.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                            {item.change.startsWith('+') ? <ArrowUpRight size={10} strokeWidth={3} /> : <ArrowDownRight size={10} strokeWidth={3} />}
                                                            {item.change}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Expandable Detail Toggle */}
                                <div className="flex justify-center py-4">
                                    <button
                                        onClick={() => setShowDetailedRepo(!showDetailedRepo)}
                                        className="flex items-center gap-3 px-8 py-4 bg-white border-2 border-slate-100 rounded-2xl text-slate-600 font-black text-xs uppercase tracking-widest hover:border-primary hover:text-primary transition-all shadow-soft hover:shadow-premium active:scale-95 group"
                                    >
                                        <div className={`p-2 rounded-lg transition-colors ${showDetailedRepo ? 'bg-primary text-white' : 'bg-slate-50 text-slate-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                                            <Activity size={16} />
                                        </div>
                                        {showDetailedRepo ? 'Collapse Modules' : 'Explore Analytics & Transit'}
                                        <div className={`transition-transform duration-300 ${showDetailedRepo ? 'rotate-180' : ''}`}>
                                            <ArrowDownRight size={16} className="text-slate-300 group-hover:text-primary" />
                                        </div>
                                    </button>
                                </div>

                                {/* Tracking View/List Area */}
                                <AnimatePresence>
                                    {showDetailedRepo && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0, y: 20 }}
                                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                                            exit={{ opacity: 0, height: 0, y: 20 }}
                                            transition={{ duration: 0.5, ease: "circOut" }}
                                            className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 overflow-hidden"
                                        >
                                            <div className="lg:col-span-2 premium-card">
                                                <div className="flex justify-between items-center mb-8">
                                                    <h3 className="text-lg font-bold text-slate-900">In Transit Consignments</h3>
                                                    <button className="text-[10px] font-bold text-primary hover:underline">View All</button>
                                                </div>
                                                <div className="overflow-x-auto">
                                                    <table className="w-full text-left">
                                                        <thead>
                                                            <tr className="border-b border-slate-50 italic">
                                                                <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">ID</th>
                                                                <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">Destination</th>
                                                                <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">Status</th>
                                                                <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest">Progress</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {[
                                                                { id: 'BA-729', to: 'Bangalore', status: 'Urgent', val: 75 },
                                                                { id: 'DE-441', to: 'Delhi Hub', status: 'Normal', val: 40 },
                                                                { id: 'HY-112', to: 'Hyderabad', status: 'Normal', val: 92 },
                                                            ].map((row, idx) => (
                                                                <tr key={idx} className="group hover:bg-slate-50/50 transition-all border-b border-slate-50 last:border-0">
                                                                    <td className="py-5 text-xs font-bold text-slate-900">{row.id}</td>
                                                                    <td className="py-5">
                                                                        <div className="flex flex-col">
                                                                            <span className="text-xs font-bold text-slate-700">{row.to}</span>
                                                                            <span className="text-[10px] text-slate-400 font-medium">Main Hub</span>
                                                                        </div>
                                                                    </td>
                                                                    <td className="py-5 italic">
                                                                        <span className={`px-2 py-1 rounded-lg text-[9px] font-black uppercase ${row.status === 'Urgent' ? 'bg-rose-50 text-rose-500 border border-rose-100' : 'bg-slate-50 text-slate-500 border border-slate-100'}`}>{row.status}</span>
                                                                    </td>
                                                                    <td className="py-5">
                                                                        <div className="flex items-center gap-3">
                                                                            <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                                                                                <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${row.val}%` }}></div>
                                                                            </div>
                                                                            <span className="text-[10px] font-black text-slate-400">{row.val}%</span>
                                                                        </div>
                                                                    </td>
                                                                </tr>
                                                            ))}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>

                                            <div className="premium-card bg-gradient-to-br from-indigo-600 via-primary to-blue-600 text-white flex flex-col justify-between border-none shadow-indigo-200/50">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-4">
                                                        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                                                            <Cpu size={16} className="text-white" />
                                                        </div>
                                                        <h3 className="text-lg font-bold italic">Bharat-AI Insights</h3>
                                                    </div>
                                                    <p className="text-indigo-50 text-xs leading-relaxed font-medium">System has detected 4 new optimal routes bypassing Mumbai terminal congestion. Estimated savings: <span className="text-white font-black">₹12,400</span>/day.</p>
                                                </div>
                                                <button className="mt-8 py-3 bg-white text-primary rounded-xl text-xs font-black transition-all hover:bg-indigo-50 shadow-lg shadow-indigo-900/20 active:scale-95">
                                                    Apply AI Optimization
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        )}

                        {activeTab === 'transactions' && (
                            <motion.div
                                key="transactions"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                                className="w-full space-y-8 pb-10"
                            >
                                {/* Transactions Header */}
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h2 className="text-2xl font-black text-slate-900 leading-none">Fleet Ledger</h2>
                                        <p className="text-sm font-medium text-slate-400 mt-2">Centralized operational capital & card management.</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-all">
                                            <Bell size={20} />
                                        </button>
                                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
                                            <img src="https://ui-avatars.com/api/?name=Admin+User&background=4f46e5&color=fff" alt="User" className="w-full h-full object-cover" />
                                        </div>
                                    </div>
                                </div>

                                {/* Top Cards Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                    {/* Fleet Card Account */}
                                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft flex flex-col gap-6 overflow-hidden">
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-base font-black text-slate-900 italic uppercase tracking-wider">Fleet Card Account</h3>
                                            <button
                                                onClick={() => setIsAddingCard(true)}
                                                className="w-10 h-10 bg-primary/5 text-primary rounded-xl flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm active:scale-90"
                                                title="Add New Card"
                                            >
                                                <Plus size={18} strokeWidth={3} />
                                            </button>
                                        </div>
                                        <div className="flex flex-wrap items-center gap-6 pb-2">
                                            {fleetCards.map((card) => (
                                                <div key={card.id} className={`relative w-full max-w-[340px] h-[200px] ${card.color} rounded-[24px] p-6 text-white shrink-0 shadow-2xl overflow-hidden group border border-white/10`}>
                                                    <div className={`absolute top-0 right-0 w-32 h-32 ${card.secondaryColor} rounded-full blur-3xl group-hover:opacity-60 transition-all duration-700`}></div>
                                                    <div className="flex justify-between items-start relative z-10">
                                                        <span className="text-xs font-black italic tracking-widest opacity-60 uppercase">DealDeck Fleet</span>
                                                        <Zap size={24} className="text-primary fill-primary" />
                                                    </div>
                                                    <div className="mt-8 relative z-10">
                                                        <p className="text-xl font-bold tracking-[0.25em] mb-1">{card.number}</p>
                                                    </div>
                                                    <div className="mt-auto flex justify-between items-end relative z-10 pt-4">
                                                        <div>
                                                            <p className="text-[10px] opacity-50 uppercase font-black tracking-widest mb-1">Card Holder</p>
                                                            <p className="text-sm font-bold uppercase italic">{card.holder}</p>
                                                        </div>
                                                        <div className="flex -space-x-2">
                                                            <div className="w-8 h-8 rounded-full bg-rose-500/80 border-2 border-slate-900/50"></div>
                                                            <div className="w-8 h-8 rounded-full bg-amber-500/80 border-2 border-slate-900/50"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Total Balance Card */}
                                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft flex flex-col">
                                        <div className="flex justify-center items-center h-full flex-col text-center py-4">
                                            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 italic">Corporate Treasury</h3>
                                            <div className="flex items-center gap-2">
                                                <span className="text-3xl font-black text-slate-900">₹6,88,560.75</span>
                                            </div>
                                            <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase tracking-wide">Dec 27, 2024 • 03:58 PM</p>

                                            <div className="grid grid-cols-3 gap-4 w-full mt-10">
                                                <button className="flex flex-col items-center gap-2 group">
                                                    <div className="w-14 h-14 bg-yellow-100/50 text-yellow-600 rounded-2xl flex items-center justify-center group-hover:bg-yellow-100 transition-all shadow-sm">
                                                        <Send size={22} />
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-500 uppercase">Disburse</span>
                                                </button>
                                                <button className="flex flex-col items-center gap-2 group">
                                                    <div className="w-14 h-14 bg-purple-100/50 text-purple-600 rounded-2xl flex items-center justify-center group-hover:bg-purple-100 transition-all shadow-sm">
                                                        <Plus size={22} />
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-500 uppercase">Topup</span>
                                                </button>
                                                <button className="flex flex-col items-center gap-2 group">
                                                    <div className="w-14 h-14 bg-emerald-100/50 text-emerald-600 rounded-2xl flex items-center justify-center group-hover:bg-emerald-100 transition-all shadow-sm">
                                                        <Download size={22} />
                                                    </div>
                                                    <span className="text-[10px] font-black text-slate-500 uppercase">Export</span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Middle Grid */}
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                                    <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft">
                                        <div className="flex justify-between items-center mb-10">
                                            <h3 className="text-lg font-black text-slate-900 tracking-tight leading-none italic">Logistics Spend</h3>
                                            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 cursor-pointer">
                                                Last 7 Days <ChevronDown size={12} />
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            {transactions
                                                .filter(tx => tx.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                                .map((tx, idx) => (
                                                    <div key={idx} className="flex justify-between items-center group cursor-pointer">
                                                        <div className="flex items-center gap-6">
                                                            <div className={`w-14 h-14 ${tx.color} rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                                                <tx.icon size={22} />
                                                            </div>
                                                            <div className="flex flex-col">
                                                                <span className="text-sm font-black text-slate-900 group-hover:text-primary transition-colors">{tx.name}</span>
                                                                <span className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wide">{tx.date}</span>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className={`text-sm font-black italic ${tx.amount < 0 ? 'text-slate-900' : 'text-emerald-500'}`}>
                                                                {tx.amount < 0 ? '-' : '+'}₹{Math.abs(tx.amount).toLocaleString('en-IN')}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                        </div>
                                    </div>

                                    <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft flex flex-col justify-between overflow-hidden">
                                        <div className="flex justify-between items-center mb-4">
                                            <h3 className="text-sm font-black text-slate-900 italic uppercase">Budget Cap</h3>
                                            <MoreHorizontal size={18} className="text-slate-300" />
                                        </div>

                                        <div className="relative flex-1 flex items-center justify-center my-4">
                                            <div className="w-[180px] h-[180px] rounded-full border-[18px] border-slate-100 border-b-transparent rotate-[225deg] relative">
                                                <div
                                                    className="absolute inset-[-18px] border-[18px] border-primary border-b-transparent rounded-full"
                                                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 0 70%)' }}
                                                ></div>
                                            </div>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                                                <span className="text-4xl font-black text-slate-900 leading-none">82.1%</span>
                                                <span className="text-[10px] font-black text-slate-400 mt-2 uppercase tracking-widest">Normal Yield</span>
                                            </div>
                                        </div>

                                        <div className="bg-emerald-50/80 border border-emerald-100/50 rounded-2xl p-4 flex justify-between items-center">
                                            <span className="text-[10px] font-black text-emerald-600 uppercase italic">Total Logistics Exp:</span>
                                            <span className="text-xs font-black text-slate-900 italic">₹4,25,481.20</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Invoice Table Area */}
                                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-soft">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                                        <h3 className="text-lg font-black text-slate-900 italic leading-none">Invoice Activity</h3>
                                        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                                            <div className="relative flex-1 md:w-64">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                                                <input
                                                    type="text"
                                                    placeholder="Search Invoices..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[11px] font-medium focus:outline-none focus:border-primary transition-all"
                                                />
                                            </div>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-bold text-slate-500 hover:bg-slate-50">
                                                <Filter size={14} /> Filter
                                            </button>
                                            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-[10px] font-bold shadow-md shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                                                Export CSV
                                            </button>
                                        </div>
                                    </div>

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="border-b border-slate-50">
                                                    <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Date & Time</th>
                                                    <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Invoice ID</th>
                                                    <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Asset Type</th>
                                                    <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Status</th>
                                                    <th className="pb-4 text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Amount</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {invoices
                                                    .filter(inv =>
                                                        inv.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                                        inv.type.toLowerCase().includes(searchQuery.toLowerCase())
                                                    )
                                                    .map((inv, idx) => (
                                                        <tr key={idx} className="group hover:bg-slate-50/50 transition-all border-b border-slate-50 last:border-0 cursor-default">
                                                            <td className="py-5 text-[11px] font-bold text-slate-500 italic">{inv.date}</td>
                                                            <td className="py-5 text-xs font-black text-slate-900 uppercase tracking-tight">{inv.id}</td>
                                                            <td className="py-5">
                                                                <span className="text-[11px] font-bold text-slate-600">{inv.type}</span>
                                                            </td>
                                                            <td className="py-5 italic">
                                                                <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase ${inv.color === 'emerald' ? 'bg-emerald-50 text-emerald-500 border border-emerald-100' : 'bg-amber-50 text-amber-500 border border-amber-100'}`}>
                                                                    {inv.status}
                                                                </span>
                                                            </td>
                                                            <td className="py-5 text-xs font-black text-slate-900 italic">₹{inv.amount.toLocaleString('en-IN')}</td>
                                                        </tr>
                                                    ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'invoices' && (
                            <motion.div
                                key="invoices"
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                className="w-full max-w-[1240px] mx-auto"
                            >
                                <div className="flex justify-between items-center mb-10">
                                    <div className="flex items-center gap-4">
                                        <h2 className="text-3xl font-black text-slate-900 italic tracking-tighter">Create Invoice</h2>
                                        <div className="h-6 w-[2px] bg-slate-200"></div>
                                        <p className="text-sm font-bold text-slate-400">Arto+ Enterprise Ledger</p>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <p className="flex items-center gap-2 text-xs font-bold text-slate-400 cursor-pointer hover:text-primary transition-colors">
                                            <HelpCircle size={16} />
                                            Do you need help?
                                        </p>
                                        <button onClick={() => setActiveTab('report')} className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all">
                                            <ChevronRight className="rotate-45" size={24} />
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-start">
                                    {/* LEFT FORM */}
                                    <div className="space-y-12">
                                        <section className="space-y-8">
                                            <h3 className="text-xl font-black text-slate-900 border-l-4 border-primary pl-4">Invoice Details</h3>

                                            {/* PEOPLE SECTION */}
                                            <div className="space-y-4">
                                                <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">People *</label>
                                                <div className="flex items-center justify-between p-5 bg-white border-2 border-slate-100 rounded-3xl shadow-sm hover:border-primary/20 transition-all group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-primary/10">
                                                            <img src={invoiceCustomer.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                                        </div>
                                                        <div>
                                                            <div className="flex items-center gap-2">
                                                                <p className="font-bold text-slate-900">{invoiceCustomer.name}</p>
                                                                <span className="px-2 py-0.5 bg-indigo-50 text-indigo-500 text-[10px] font-black rounded-full uppercase italic border border-indigo-100">On Arto+</span>
                                                            </div>
                                                            <p className="text-xs text-slate-400 mt-0.5">{invoiceCustomer.email}</p>
                                                        </div>
                                                    </div>
                                                    <button className="p-2 text-slate-300 hover:text-primary transition-all group-hover:bg-slate-50 rounded-xl">
                                                        <CreditCard size={18} />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* SUBJECT, DATE, CURRENCY */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="md:col-span-2 space-y-4">
                                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Subject</label>
                                                    <input
                                                        type="text"
                                                        value={invoiceSubject}
                                                        onChange={(e) => setInvoiceSubject(e.target.value)}
                                                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-primary outline-none transition-all placeholder:text-slate-300"
                                                        placeholder="e.g. Service per June 2023"
                                                    />
                                                </div>
                                                <div className="space-y-4">
                                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Due date</label>
                                                    <div className="relative">
                                                        <input
                                                            type="text"
                                                            value={invoiceDueDate}
                                                            onChange={(e) => setInvoiceDueDate(e.target.value)}
                                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-primary outline-none transition-all"
                                                        />
                                                        <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                                                    </div>
                                                </div>
                                                <div className="space-y-4">
                                                    <label className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Currency</label>
                                                    <select
                                                        value={invoiceCurrency}
                                                        onChange={(e) => setInvoiceCurrency(e.target.value)}
                                                        className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-primary outline-none transition-all appearance-none cursor-pointer"
                                                    >
                                                        <option>IDR - Indonesian Rupiah</option>
                                                        <option>INR - Indian Rupee</option>
                                                        <option>USD - US Dollar</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </section>

                                        {/* PRODUCT SECTION */}
                                        <section className="space-y-8">
                                            <h3 className="text-xl font-black text-slate-900 border-l-4 border-primary pl-4">Product</h3>
                                            <div className="space-y-6">
                                                <div className="grid grid-cols-[2fr_1fr_1fr_40px] gap-6 text-[11px] font-black text-slate-400 uppercase tracking-widest pl-4">
                                                    <p>Item</p>
                                                    <p>Qty *</p>
                                                    <p>Tax</p>
                                                    <p></p>
                                                </div>

                                                <div className="space-y-4">
                                                    {invoiceItems.map((item, index) => (
                                                        <div key={item.id} className="grid grid-cols-[2fr_1fr_1fr_40px] gap-6 items-center bg-white border-2 border-slate-100 p-4 rounded-3xl hover:border-primary/20 transition-all shadow-sm">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 bg-slate-100 rounded-2xl overflow-hidden flex items-center justify-center p-2">
                                                                    <img src={item.image} alt="item" className="w-full h-full object-contain" />
                                                                </div>
                                                                <div>
                                                                    <p className="text-sm font-bold text-slate-900">{item.name}</p>
                                                                    <p className="text-[11px] font-bold text-slate-400 mt-0.5 uppercase tracking-tighter italic">₹ {item.price.toLocaleString()}</p>
                                                                </div>
                                                            </div>
                                                            <input
                                                                type="number"
                                                                value={item.qty}
                                                                onChange={(e) => {
                                                                    const newItems = [...invoiceItems];
                                                                    newItems[index].qty = parseInt(e.target.value) || 0;
                                                                    setInvoiceItems(newItems);
                                                                }}
                                                                className="bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 text-sm font-black text-center outline-none focus:border-primary transition-all"
                                                            />
                                                            <div className="relative">
                                                                <select
                                                                    value={item.tax}
                                                                    onChange={(e) => {
                                                                        const newItems = [...invoiceItems];
                                                                        newItems[index].tax = parseInt(e.target.value);
                                                                        setInvoiceItems(newItems);
                                                                    }}
                                                                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-4 py-3 text-sm font-black outline-none focus:border-primary appearance-none cursor-pointer"
                                                                >
                                                                    <option value={10}>10%</option>
                                                                    <option value={18}>18%</option>
                                                                    <option value={5}>5%</option>
                                                                    <option value={0}>0%</option>
                                                                </select>
                                                            </div>
                                                            <button
                                                                onClick={() => setInvoiceItems(invoiceItems.filter(i => i.id !== item.id))}
                                                                className="text-slate-300 hover:text-rose-500 transition-colors"
                                                            >
                                                                <MoreHorizontal size={24} className="rotate-90" />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>

                                                <button
                                                    onClick={() => setInvoiceItems([...invoiceItems, { id: Date.now(), name: 'New Service Node', price: 50000, qty: 1, tax: 10, image: 'https://api.dicebear.com/7.x/shapes/svg?seed=' + Math.random() }])}
                                                    className="flex items-center gap-2 text-primary text-xs font-black uppercase tracking-widest bg-primary/5 hover:bg-primary/10 px-6 py-4 rounded-2xl border-2 border-dashed border-primary/20 transition-all w-full justify-center"
                                                >
                                                    <Plus size={16} />
                                                    Add New Line
                                                </button>
                                            </div>

                                            <div className="space-y-6 pt-6 border-t border-slate-100">
                                                <div className="flex items-center gap-4">
                                                    <button onClick={() => setInvoiceCouponActive(!invoiceCouponActive)} className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${invoiceCouponActive ? 'bg-primary border-primary text-white' : 'bg-white border-slate-200'}`}>
                                                        {invoiceCouponActive && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                                    </button>
                                                    <p className="text-sm font-bold text-slate-600">Add Coupon {invoiceCouponActive && <span className="text-primary ml-2 font-black italic">[Applied: SAVE50]</span>}</p>
                                                </div>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-4">
                                                        <button onClick={() => setInvoiceDiscountActive(!invoiceDiscountActive)} className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${invoiceDiscountActive ? 'bg-primary border-primary text-white' : 'bg-white border-slate-200'}`}>
                                                            {invoiceDiscountActive && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                                                        </button>
                                                        <p className="text-sm font-bold text-slate-600">Add Discount</p>
                                                    </div>
                                                    {invoiceDiscountActive && (
                                                        <select
                                                            value={invoiceDiscountTitle}
                                                            onChange={(e) => setInvoiceDiscountTitle(e.target.value)}
                                                            className="bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-3 text-xs font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer"
                                                        >
                                                            <option>Summer Sale 10th</option>
                                                            <option>Bulk Logistics - 5%</option>
                                                            <option>VIP Partner - 15%</option>
                                                        </select>
                                                    )}
                                                </div>
                                            </div>
                                        </section>

                                        <div className="flex items-center gap-8 pt-8">
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">Last saved: Today at 4:30 PM</p>
                                            <div className="flex gap-4 flex-1">
                                                <button onClick={() => setActiveTab('report')} className="flex-1 py-5 text-sm font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 rounded-3xl transition-all">Cancel</button>
                                                <button
                                                    onClick={() => {
                                                        setIsProcessingInvoice(true);
                                                        setTimeout(() => {
                                                            setIsProcessingInvoice(false);
                                                            setNotifications([{
                                                                id: Date.now(),
                                                                title: 'Invoice Nodes Synced',
                                                                desc: `INV-2398 processed for ${invoiceCustomer.name}`,
                                                                time: 'Just now',
                                                                type: 'success'
                                                            }, ...notifications]);
                                                        }, 2000);
                                                    }}
                                                    disabled={isProcessingInvoice}
                                                    className={`flex-[2] gradient-btn py-5 text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 ${isProcessingInvoice ? 'opacity-50 cursor-not-allowed' : ''}`}
                                                >
                                                    {isProcessingInvoice ? (
                                                        <div className="flex gap-1">
                                                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></div>
                                                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                                            <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></div>
                                                        </div>
                                                    ) : (
                                                        "Processing Invoice"
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* RIGHT PREVIEW */}
                                    <div className="sticky top-10">
                                        <div className="flex items-center justify-between mb-8">
                                            <h3 className="text-xl font-black text-slate-900 flex items-center gap-3 italic">
                                                Preview
                                                <HelpCircle size={16} className="text-slate-300" />
                                            </h3>
                                            <div className="flex gap-4">
                                                <button
                                                    onClick={async () => {
                                                        const element = document.getElementById('invoice-preview');
                                                        if (!element) return;
                                                        const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
                                                        const imgData = canvas.toDataURL('image/png');
                                                        const pdf = new jsPDF('p', 'mm', 'a4');
                                                        const imgWidth = 210;
                                                        const imgHeight = (canvas.height * imgWidth) / canvas.width;
                                                        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
                                                        pdf.save(`Invoice_${invoiceCustomer.name.replace(/\s+/g, '_')}_${Date.now()}.pdf`);
                                                    }}
                                                    className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm"
                                                >
                                                    <FileText size={16} />
                                                    PDF
                                                </button>
                                                <button className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm">
                                                    <Bell size={16} />
                                                    Email
                                                </button>
                                                <button className="p-3 bg-white border border-slate-100 rounded-2xl flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 hover:border-primary hover:text-primary transition-all shadow-sm">
                                                    <CreditCard size={16} />
                                                    Payment
                                                </button>
                                            </div>
                                        </div>

                                        <div id="invoice-preview" className="bg-white rounded-[40px] shadow-2xl overflow-hidden border border-slate-100 p-10 space-y-10 min-h-[700px]">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <h4 className="text-2xl font-black text-slate-900 tracking-tight">INV2398-08-087</h4>
                                                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-1">Arto+ Certified Ledger</p>
                                                </div>
                                                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary border border-primary/20">
                                                    <Zap fill="currentColor" size={24} />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-2 gap-10">
                                                <div className="space-y-1">
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Due date</p>
                                                    <p className="text-xs font-bold text-slate-900">{invoiceDueDate}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Subject</p>
                                                    <p className="text-xs font-bold text-slate-900">{invoiceSubject}</p>
                                                </div>
                                                <div className="space-y-1 text-left">
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Billed to</p>
                                                    <p className="text-xs font-bold text-slate-900">{invoiceCustomer.name}</p>
                                                    <p className="text-[10px] text-slate-500">{invoiceCustomer.email}</p>
                                                </div>
                                                <div className="space-y-1 text-left">
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Currency</p>
                                                    <p className="text-xs font-bold text-slate-900">{invoiceCurrency}</p>
                                                </div>
                                            </div>

                                            <div className="space-y-4 pt-10 border-t-2 border-dashed border-slate-100">
                                                <div className="grid grid-cols-[1.5fr_0.5fr_1fr_1fr] gap-4 text-[9px] font-black text-slate-300 uppercase tracking-widest pl-4">
                                                    <p>Description</p>
                                                    <p>Qty</p>
                                                    <p>Unit Price</p>
                                                    <p className="text-right">Amount</p>
                                                </div>
                                                {invoiceItems.map((item) => (
                                                    <div key={item.id} className="grid grid-cols-[1.5fr_0.5fr_1fr_1fr] gap-4 items-center bg-slate-50/30 p-4 rounded-3xl border border-transparent hover:border-slate-100 hover:bg-white transition-all">
                                                        <div className="flex items-center gap-3">
                                                            <div className="w-8 h-8 bg-white rounded-xl flex items-center justify-center p-1.5 border border-slate-100">
                                                                <img src={item.image} alt="icon" className="w-full h-full object-contain" />
                                                            </div>
                                                            <p className="text-[11px] font-bold text-slate-700">{item.name}</p>
                                                        </div>
                                                        <p className="text-[11px] font-black text-slate-900">{item.qty}</p>
                                                        <p className="text-[11px] font-bold text-slate-500">₹{item.price.toLocaleString()}</p>
                                                        <p className="text-[11px] font-black text-slate-900 text-right uppercase italic">₹{(item.qty * item.price).toLocaleString()}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="pt-10 flex flex-col items-end space-y-4">
                                                <div className="w-full max-w-[240px] space-y-3">
                                                    <div className="flex justify-between items-center text-[11px]">
                                                        <p className="font-bold text-slate-400">Subtotal</p>
                                                        <p className="font-black text-slate-900 italic uppercase tracking-tighter">₹{invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0).toLocaleString()}</p>
                                                    </div>
                                                    <div className="flex justify-between items-center text-[11px]">
                                                        <p className="font-bold text-slate-400">Total Tax</p>
                                                        <p className="font-black text-slate-900 italic uppercase tracking-tighter">₹{Math.round(invoiceItems.reduce((acc, i) => acc + (i.qty * i.price * (i.tax / 100)), 0)).toLocaleString()}</p>
                                                    </div>
                                                    {invoiceDiscountActive && (
                                                        <div className="flex justify-between items-center text-[11px]">
                                                            <p className="font-bold text-primary italic lowercase tracking-tight">Discount ({invoiceDiscountPercent}%)</p>
                                                            <p className="font-black text-primary italic uppercase tracking-tighter">-₹{Math.round(invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0) * (invoiceDiscountPercent / 100)).toLocaleString()}</p>
                                                        </div>
                                                    )}
                                                    {invoiceCouponActive && (
                                                        <div className="flex justify-between items-center text-[11px]">
                                                            <p className="font-bold text-emerald-500 italic lowercase tracking-tight">Coupon SAVE50</p>
                                                            <p className="font-black text-emerald-500 italic uppercase tracking-tighter">-₹50</p>
                                                        </div>
                                                    )}
                                                    <div className="h-[1px] bg-slate-100" />
                                                    <div className="flex justify-between items-center pt-2">
                                                        <p className="text-xs font-black text-slate-900 uppercase tracking-widest italic">Total</p>
                                                        <p className="text-xl font-black text-primary italic uppercase tracking-widest">
                                                            ₹{Math.round(
                                                                invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0) +
                                                                invoiceItems.reduce((acc, i) => acc + (i.qty * i.price * (i.tax / 100)), 0) -
                                                                (invoiceDiscountActive ? (invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0) * (invoiceDiscountPercent / 100)) : 0) -
                                                                (invoiceCouponActive ? 50 : 0)
                                                            ).toLocaleString()}
                                                        </p>
                                                    </div>
                                                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 italic">
                                                        <p>Amount due</p>
                                                        <p>₹{Math.round(
                                                            invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0) +
                                                            invoiceItems.reduce((acc, i) => acc + (i.qty * i.price * (i.tax / 100)), 0) -
                                                            (invoiceDiscountActive ? (invoiceItems.reduce((acc, i) => acc + (i.qty * i.price), 0) * (invoiceDiscountPercent / 100)) : 0) -
                                                            (invoiceCouponActive ? 50 : 0)
                                                        ).toLocaleString()}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="pt-10">
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">Attachment</p>
                                                <div className="flex items-center justify-between p-4 border-2 border-slate-50 rounded-3xl hover:border-primary/10 transition-all cursor-pointer group">
                                                    <div className="flex items-center gap-4">
                                                        <div className="p-2 bg-slate-50 rounded-xl text-slate-400 group-hover:text-primary transition-colors">
                                                            <FileText size={20} />
                                                        </div>
                                                        <div>
                                                            <p className="text-[11px] font-bold text-slate-900">Product list.PDF</p>
                                                            <p className="text-[9px] text-slate-400">512kb</p>
                                                        </div>
                                                    </div>
                                                    <button className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-widest">
                                                        Download
                                                        <Download size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'fleet' && (
                            <motion.div
                                key="fleet"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="w-full space-y-8"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-black text-slate-900 italic">Fleet Operations</h2>
                                    <div className="flex gap-4">
                                        <button className="gradient-btn">Track Live Fleet</button>
                                        <button onClick={() => setActiveTab('report')} className="text-sm font-bold text-primary hover:underline">Back</button>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {[
                                        { label: 'Active Trucks', val: '142', sub: 'Hub Delhi-NCR', trend: '+12' },
                                        { label: 'Fuel Efficiency', val: '8.4 km/l', sub: 'Avg last 30d', trend: '-2.1%' },
                                        { label: 'Pending Repairs', val: '08', sub: 'In Hub Mumbai', trend: 'Critical' },
                                    ].map((stat, i) => (
                                        <div key={i} className="premium-card p-6">
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                                            <p className="text-3xl font-black text-slate-900 mt-2 italic">{stat.val}</p>
                                            <div className="flex justify-between items-center mt-4">
                                                <span className="text-[10px] font-bold text-slate-400">{stat.sub}</span>
                                                <span className={`text-[10px] font-black italic ${stat.trend === 'Critical' ? 'text-rose-500' : 'text-emerald-500'}`}>{stat.trend}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="premium-card h-[400px] flex items-center justify-center bg-slate-900 text-white overflow-hidden relative">
                                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                                        <Globe size={600} className="text-primary absolute -bottom-40 -right-40" />
                                    </div>
                                    <div className="relative text-center">
                                        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 mx-auto border-2 border-primary animate-pulse">
                                            <Truck size={40} className="text-primary" />
                                        </div>
                                        <h3 className="text-xl font-bold italic tracking-tight">Geospatial Distribution</h3>
                                        <p className="text-white/40 text-xs mt-2">Real-time GPS nodes connected via DealDeck Satellite</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'vendors' && (
                            <motion.div
                                key="vendors"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="w-full space-y-8"
                            >
                                <div className="flex justify-between items-center">
                                    <h2 className="text-2xl font-black text-slate-900 italic uppercase tracking-tighter">Vendor Management Hub</h2>
                                    <button onClick={() => setActiveTab('report')} className="text-sm font-bold text-primary hover:underline">Back</button>
                                </div>
                                <div className="premium-card p-8 bg-white border-primary/10">
                                    <div className="flex mb-8 gap-8 border-b border-slate-50 pb-6">
                                        <div className="p-4 bg-emerald-50 rounded-2xl flex items-center gap-4">
                                            <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                                                <Users size={24} />
                                            </div>
                                            <div>
                                                <p className="text-2xl font-black text-slate-900">42</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase">Trusted Vendors</p>
                                            </div>
                                        </div>
                                        <div className="p-4 bg-amber-50 rounded-2xl flex items-center gap-4">
                                            <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-amber-200">
                                                <Zap size={24} />
                                            </div>
                                            <div>
                                                <p className="text-2xl font-black text-slate-900">₹8.4M</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase">Active Contracts</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {['Tata Motors', 'Reliance Logistics', 'CEAT Tyres', 'Bharat Petroleum'].map((vendor, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 hover:bg-slate-50 rounded-2xl transition-all group">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400 group-hover:bg-primary group-hover:text-white transition-all uppercase">{vendor[0]}</div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-900 group-hover:text-primary transition-all">{vendor}</p>
                                                        <p className="text-[10px] text-slate-400 italic">Preferred Grade A Vendor</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-6">
                                                    <div className="text-right">
                                                        <p className="text-[10px] font-bold text-slate-400">Reliability</p>
                                                        <div className="flex gap-0.5 mt-1">
                                                            {[1, 2, 3, 4, 5].map(s => <div key={s} className="w-1 h-3 bg-emerald-400 rounded-full" />)}
                                                        </div>
                                                    </div>
                                                    <button className="p-3 bg-white border border-slate-100 rounded-xl text-slate-400 hover:text-primary transition-all shadow-sm">
                                                        <ArrowRight size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {!['report', 'dashboard', 'invoices', 'transactions', 'fleet', 'vendors', 'analytics'].includes(activeTab) && (
                            <motion.div
                                key="other"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center h-[70vh] text-center"
                            >
                                <div className="w-24 h-24 bg-primary/5 rounded-3xl flex items-center justify-center mb-6">
                                    <RefreshCcw size={48} className="text-primary animate-spin-slow" />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-900 italic">Syncing Module...</h3>
                                <p className="text-slate-500 max-w-sm mt-2">The AI engine is indexing regional nodes for <span className="font-bold text-primary italic uppercase tracking-wider">{activeTab}</span>.</p>
                                <button onClick={() => setActiveTab('report')} className="mt-8 text-primary font-bold hover:underline italic">Return to Reports</button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Indian Context Info Drawer (Right Side) */}
            <AnimatePresence>
                {showRegionalFlux && (
                    <motion.aside
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 340, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "circOut" }}
                        className="bg-white border-l border-slate-200 flex flex-col overflow-hidden shrink-0 h-full relative z-30"
                    >
                        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-3 italic">
                                    <Zap className="text-warning fill-warning/20" size={20} />
                                    Regional Flux
                                </h3>
                                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-widest italic">Live Status</p>
                            </div>
                            <button
                                onClick={() => setShowRegionalFlux(false)}
                                className="p-2 hover:bg-slate-50 rounded-xl text-slate-400 hover:text-rose-500 transition-colors"
                            >
                                <ChevronLeft size={20} />
                            </button>
                        </div>

                        <div className="p-8 space-y-10 overflow-y-auto custom-scrollbar">
                            <div className="space-y-6">
                                {[
                                    { hub: 'Mumbai Port (JNPT)', msg: 'Congestion detected. 4hr delay for Pharma.', time: '2m ago', type: 'Delay' },
                                    { hub: 'Delhi Air Cargo', msg: 'Customs bottleneck. Priority 1 clearing needed.', time: '14m ago', type: 'Hold' },
                                    { hub: 'Bangalore DC', msg: 'AI flagged Hub #4 mismatch.', time: '1h ago', type: 'Alert' },
                                ].map((alert, i) => (
                                    <div key={i} className="group relative pl-4 border-l-2 border-slate-100 hover:border-primary transition-colors py-1">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[10px] font-bold text-primary uppercase tracking-widest italic">{alert.type}</span>
                                            <span className="text-[10px] font-bold text-slate-400 italic">{alert.time}</span>
                                        </div>
                                        <p className="text-[11px] font-bold text-slate-900 leading-normal italic">{alert.hub}</p>
                                        <p className="text-[10px] font-medium text-slate-500 leading-relaxed mt-1">{alert.msg}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="premium-card bg-slate-50 border-none p-5 shadow-none group transition-all hover:bg-indigo-50/50">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary italic font-black text-sm">28°C</div>
                                    <div>
                                        <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest italic leading-none">Local Context</h4>
                                        <p className="text-[10px] font-bold text-slate-400 mt-1 italic">Weather Alert</p>
                                    </div>
                                </div>
                                <p className="text-[10px] leading-relaxed text-slate-600 italic">Monsoon patterns in Western Ghats may impact Mumbai-Pune transits in next 48hrs.</p>
                            </div>
                        </div>
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* --- ADD CARD MODAL --- */}
            <AnimatePresence>
                {isAddingCard && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-md rounded-[40px] shadow-2xl overflow-hidden border border-white/20"
                        >
                            <div className="p-10">
                                <div className="flex justify-between items-center mb-8">
                                    <h3 className="text-2xl font-black text-slate-900 italic">Issue New Card</h3>
                                    <button onClick={() => setIsAddingCard(false)} className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all">
                                        <ChevronRight className="rotate-45" size={20} />
                                    </button>
                                </div>

                                <form onSubmit={handleAddCard} className="space-y-6">
                                    <div>
                                        <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic mb-3 block">Card Holder Entity</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="e.g. South Region Logistics Hub"
                                            className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-primary outline-none transition-all placeholder:text-slate-300"
                                            value={newCardData.holder}
                                            onChange={(e) => setNewCardData({ ...newCardData, holder: e.target.value })}
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic mb-3 block">Asset Type</label>
                                            <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold focus:border-primary outline-none transition-all appearance-none cursor-pointer">
                                                <option>Fleet Hub</option>
                                                <option>Executive</option>
                                                <option>Regional Admin</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest italic mb-3 block">Daily Cap (₹)</label>
                                            <input type="text" placeholder="50,000" className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold opacity-50 pointer-events-none" disabled />
                                        </div>
                                    </div>

                                    <div className="pt-6 flex flex-col gap-3">
                                        <button type="submit" className="gradient-btn w-full py-5 text-sm uppercase tracking-widest font-black shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 active:scale-[0.98] transition-all">
                                            Activate Virtual Card
                                        </button>
                                        <button type="button" onClick={() => setIsAddingCard(false)} className="w-full py-4 text-[10px] font-black text-slate-400 hover:text-rose-500 uppercase tracking-[0.2em] transition-all">
                                            Cancel Request
                                        </button>
                                    </div>
                                </form>
                            </div>
                            <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Secured via DealDeck Enterprise Ledger Protocol v2.4</p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* --- NOTIFICATION DRAWER --- */}
            <AnimatePresence>
                {showNotifications && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowNotifications(false)}
                            className="fixed inset-0 z-[110] bg-slate-900/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-full w-[400px] z-[120] bg-white shadow-2xl border-l border-slate-100 flex flex-col"
                        >
                            <div className="p-8 border-b border-slate-100 flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-black text-slate-900 italic">System Nodes</h3>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Live Intelligence Feed</p>
                                </div>
                                <button onClick={() => setShowNotifications(false)} className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:text-primary transition-all">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                            <div className="flex-1 overflow-y-auto p-8 space-y-6">
                                {notifications.map((n) => (
                                    <div key={n.id} className="group cursor-pointer">
                                        <div className="flex justify-between items-start">
                                            <div className="flex gap-4">
                                                <div className={`w-2 h-2 rounded-full mt-2 animate-pulse ${n.id === 1 ? 'bg-emerald-500 shadow-lg shadow-emerald-200' : 'bg-rose-500 shadow-lg shadow-rose-200'}`}></div>
                                                <div>
                                                    <h4 className="text-sm font-black text-slate-900 group-hover:text-primary transition-all italic">{n.title}</h4>
                                                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.desc}</p>
                                                    <p className="text-[9px] font-bold text-slate-400 mt-3 uppercase tracking-widest">{n.time}</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="h-[1px] w-full bg-slate-50 mt-6 group-last:hidden" />
                                    </div>
                                ))}
                            </div>
                            <div className="p-8 bg-slate-50 flex gap-4 mt-auto">
                                <button className="flex-1 bg-white border border-slate-200 py-3 rounded-xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:border-primary transition-all">Mark All Read</button>
                                <button className="flex-1 bg-slate-900 py-3 rounded-xl text-[10px] font-black text-white uppercase tracking-widest hover:bg-slate-800 transition-all">Settings</button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

const ChevronDown = ({ size, className }: { size: number, className?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export default App;
