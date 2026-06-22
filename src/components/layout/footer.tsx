import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { CONTACT_EMAIL, SITE_NAME, SITE_SHORT } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-luxury-black text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-2xl tracking-[0.15em] uppercase mb-1">{SITE_SHORT}</h3>
            <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">Luxury Fashion</p>
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium luxury fashion inspired by music-star culture. Children&apos;s, men&apos;s, and women&apos;s senator suits, agbada, and ankara.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2 mt-4 text-sm text-gold hover:underline"
            >
              <Mail size={16} />
              {CONTACT_EMAIL}
            </a>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Explore</h4>
            <ul className="space-y-3">
              <li><Link href="/shop" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Shop</Link></li>
              <li><Link href="/shows" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Fashion Shows</Link></li>
              <li><Link href="/gallery" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link href="/about" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">About</Link></li>
              <li><Link href="/contact" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Account</h4>
            <ul className="space-y-3">
              <li><Link href="/login" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Sign In</Link></li>
              <li><Link href="/signup" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Create Account</Link></li>
              <li><Link href="/profile" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">My Profile</Link></li>
              <li><Link href="/orders" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Order History</Link></li>
              <li><Link href="/wishlist" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">Wishlist</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Contact</h4>
            <ul className="space-y-3 mb-6">
              <li>
                <Link href="/contact" prefetch className="text-sm text-gray-400 hover:text-gold transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-gray-400 hover:text-gold transition-colors break-all">
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Connect</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-gray-500 hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-500 hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
