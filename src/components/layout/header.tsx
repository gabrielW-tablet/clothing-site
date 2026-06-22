"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, Heart, User, Menu, X, Search } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { cn, SITE_SHORT } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { data: session } = useSession();
  const totalItems = useCartStore((s) => s.totalItems());

  useEffect(() => {
    navLinks.forEach((link) => router.prefetch(link.href));
  }, [router]);

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const goTo = (href: string) => {
    setMobileOpen(false);
    if (href !== pathname) {
      router.push(href);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchOpen(false);
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-[100] bg-surface-elevated border-b border-page-dark/50 shadow-sm">
        <div className="bg-luxury-black text-white text-center py-2 text-xs tracking-[0.2em] uppercase pointer-events-none select-none">
          Premium Luxury Fashion — Free shipping on orders over $500
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          {/* Desktop: logo | nav | icons */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:h-20">
            <Link href="/" prefetch className="flex-shrink-0 justify-self-start relative z-10">
              <h1 className="font-display text-2xl lg:text-3xl font-light tracking-[0.15em] uppercase">
                {SITE_SHORT}
              </h1>
              <p className="text-[10px] tracking-[0.3em] uppercase text-gold text-center -mt-1">
                Luxury Fashion
              </p>
            </Link>

            <nav className="flex items-center gap-6 xl:gap-8 justify-self-center relative z-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch
                  className={cn(
                    "py-2 px-1 text-xs uppercase tracking-widest cursor-pointer transition-colors duration-100",
                    pathname === link.href ? "text-gold font-medium" : "text-luxury-black hover:text-gold"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-3 sm:gap-4 justify-self-end relative z-10">
              <button
                type="button"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 hover:text-gold transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
              <Link href="/wishlist" prefetch className="p-2 hover:text-gold transition-colors">
                <Heart size={20} />
              </Link>
              <Link href="/cart" prefetch className="p-2 hover:text-gold transition-colors relative">
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-gold text-white text-[10px] flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
              {session ? (
                <ProfileMenu session={session} />
              ) : (
                <Link href="/login" prefetch className="text-xs uppercase tracking-widest hover:text-gold transition-colors">
                  Sign In
                </Link>
              )}
            </div>
          </div>

          {/* Mobile / tablet bar */}
          <div className="flex lg:hidden h-16 items-center justify-between relative z-10">
            <button
              type="button"
              className="p-2 -ml-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <Link href="/" prefetch className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
              <h1 className="font-display text-xl font-light tracking-[0.15em] uppercase">
                {SITE_SHORT}
              </h1>
            </Link>

            <div className="flex items-center gap-2">
              <Link href="/cart" prefetch className="p-2 relative">
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-gold text-white text-[10px] flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {searchOpen && (
            <form onSubmit={handleSearch} className="pb-4 relative z-10">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search luxury fashion..."
                className="w-full border-b border-gold bg-transparent py-2 text-sm focus:outline-none"
                autoFocus
              />
            </form>
          )}
        </div>
      </header>

      {/* Mobile menu — only mounted when open so it never blocks clicks */}
      {mobileOpen && (
        <>
          <button
            type="button"
            aria-label="Close menu"
            className="lg:hidden fixed inset-0 top-[88px] z-[90] bg-luxury-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="lg:hidden fixed left-0 top-[88px] bottom-0 z-[95] w-[min(100%,20rem)] bg-surface border-r border-page-dark/40 shadow-xl overflow-y-auto">
            <nav className="flex flex-col p-6 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => goTo(link.href)}
                  className={cn(
                    "text-left text-sm uppercase tracking-widest py-3 px-2 border-b border-page-dark/20 cursor-pointer hover:text-gold transition-colors",
                    pathname === link.href && "text-gold font-medium"
                  )}
                >
                  {link.label}
                </button>
              ))}
              {!session && (
                <>
                  <button type="button" onClick={() => goTo("/login")} className="text-left text-sm uppercase tracking-widest py-3 px-2 cursor-pointer hover:text-gold">
                    Sign In
                  </button>
                  <button type="button" onClick={() => goTo("/signup")} className="text-left text-sm uppercase tracking-widest py-3 px-2 text-gold cursor-pointer">
                    Create Account
                  </button>
                </>
              )}
              <button type="button" onClick={() => goTo("/wishlist")} className="text-left text-sm uppercase tracking-widest py-3 px-2 cursor-pointer hover:text-gold">
                Wishlist
              </button>
            </nav>
          </div>
        </>
      )}
    </>
  );
}

function ProfileMenu({ session }: { session: { user: { name?: string | null; email?: string | null; image?: string | null; role?: string } } }) {
  return (
    <div className="relative group">
      <Link
        href={session.user.role === "ADMIN" ? "/admin" : "/profile"}
        prefetch
        className="p-1 hover:text-gold transition-colors block"
      >
        {session.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={session.user.image}
            alt={session.user.name || "Profile"}
            className="w-8 h-8 rounded-full object-cover ring-1 ring-page-dark/30"
          />
        ) : (
          <User size={20} className="p-0.5" />
        )}
      </Link>
      <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 pointer-events-none group-hover:pointer-events-auto">
        <div className="bg-surface-elevated border border-page-dark/40 luxury-shadow py-2 min-w-[200px]">
          <p className="px-4 py-2 text-xs font-medium text-luxury-black border-b truncate">
            {session.user.name || "My Account"}
          </p>
          <p className="px-4 py-1 text-[10px] text-luxury-muted border-b truncate">{session.user.email}</p>
          <Link href="/profile" prefetch className="block px-4 py-2.5 text-xs uppercase tracking-wider hover:bg-gray-50 text-gold font-medium">
            My Profile
          </Link>
          <Link href="/orders" prefetch className="block px-4 py-2 text-xs uppercase tracking-wider hover:bg-gray-50">
            Orders
          </Link>
          {session.user.role === "ADMIN" && (
            <Link href="/admin" prefetch className="block px-4 py-2 text-xs uppercase tracking-wider hover:bg-gray-50 text-gold">
              Admin Dashboard
            </Link>
          )}
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/" })}
            className="w-full text-left px-4 py-2 text-xs uppercase tracking-wider hover:bg-gray-50 text-red-600"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
