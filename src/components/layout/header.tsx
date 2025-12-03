"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { useAuthStore } from "@/stores/auth-store";
import Link from "next/link";

const pageTitles: Record<string, string> = {
  "/projects": "Projects",
  "/documents": "Documents",
  "/jurisdictions": "Jurisdictions",
  "/billing": "Billing",
  "/settings": "Settings",
  "/help": "Help & Support",
};

export function Header() {
  const pathname = usePathname();
  const { profile } = useAuthStore();
  const [searchOpen, setSearchOpen] = React.useState(false);

  // Get page title from path
  const getPageTitle = () => {
    if (pathname.startsWith("/projects/") && pathname !== "/projects") {
      return "Project Details";
    }
    return pageTitles[pathname] || "Dashboard";
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-lg">
      {/* Left: Page Title */}
      <div>
        <h1 className="text-xl font-semibold text-slate-900">{getPageTitle()}</h1>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative">
          {searchOpen ? (
            <div className="flex items-center">
              <Input
                type="search"
                placeholder="Search projects..."
                className="w-64"
                autoFocus
                onBlur={() => setSearchOpen(false)}
              />
            </div>
          ) : (
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            >
              <Search className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Notifications */}
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* New Project Button */}
        <Link href="/projects/new">
          <Button size="default">
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </Link>
      </div>
    </header>
  );
}




