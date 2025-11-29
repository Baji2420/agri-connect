"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BookOpen,
  Users,
  BarChart2,
  Leaf,
  Settings,
  LogOut,
  User,
} from "lucide-react";

const navConfig = {
  shared: [
    {
      href: "/dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
    },
  ],
  farmer: [
    {
      href: "/dashboard/products",
      label: "Products",
      icon: Package,
    },
    {
      href: "/dashboard/orders",
      label: "Orders",
      icon: ShoppingCart,
    },
    {
      href: "/dashboard/learning",
      label: "Learning Center",
      icon: BookOpen,
    },
  ],
  buyer: [
    {
      href: "/dashboard/orders",
      label: "My Orders",
      icon: ShoppingCart,
    },
    {
      href: "/dashboard/profile",
      label: "Profile",
      icon: User,
    },
  ],
  admin: [
    {
      href: "/dashboard/orders",
      label: "All Orders",
      icon: ShoppingCart,
    },
    {
      href: "/dashboard/admin/users",
      label: "Manage Users",
      icon: Users,
    },
    {
      href: "/dashboard/admin/transactions",
      label: "Transactions",
      icon: BarChart2,
    },
  ],
};

type Role = "admin" | "farmer" | "buyer";

export function DashboardNav({ role = "farmer" }: { role?: Role }) {
  const pathname = usePathname();
  const navItems = [...navConfig.shared, ...(navConfig[role] || [])];

  return (
    <nav className="grid items-start gap-2">
      {navItems.map((item, index) => (
        <Link key={index} href={item.href}>
          <span
            className={cn(
              "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
              pathname === item.href ? "bg-accent" : "transparent"
            )}
          >
            <item.icon className="mr-2 h-4 w-4" />
            <span>{item.label}</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
