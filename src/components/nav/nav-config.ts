import {
  LayoutDashboard, Building2, Tags, Package, Store, Users, ShoppingCart,
  Wallet, BookOpen, Warehouse, Truck, ClipboardList, BarChart3, Settings,
  MapPin, User, type LucideIcon,
} from "lucide-react";

export type NavItem = { label: string; href: string; icon: LucideIcon };

export const adminNav: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Companies", href: "/admin/companies", icon: Building2 },
  { label: "Categories", href: "/admin/categories", icon: Tags },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Shops", href: "/admin/shops", icon: Store },
  { label: "Employees", href: "/admin/employees", icon: Users },
  { label: "Orders", href: "/admin/orders", icon: ShoppingCart },
  { label: "Payments", href: "/admin/payments", icon: Wallet },
  { label: "Ledger", href: "/admin/ledger", icon: BookOpen },
  { label: "Warehouse", href: "/admin/warehouse", icon: Warehouse },
  { label: "Suppliers", href: "/admin/suppliers", icon: Truck },
  { label: "Purchases", href: "/admin/purchases", icon: ClipboardList },
  { label: "Reports", href: "/admin/reports", icon: BarChart3 },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export const employeeNav: NavItem[] = [
  { label: "Home", href: "/employee/dashboard", icon: LayoutDashboard },
  { label: "Shops", href: "/employee/shops", icon: Store },
  { label: "Orders", href: "/employee/orders", icon: ShoppingCart },
  { label: "Visits", href: "/employee/visits", icon: MapPin },
  { label: "Profile", href: "/employee/profile", icon: User },
];