"use client";

import Link from "next/link";
import { useCart } from "@/components/cart/cart-context";
import { CartDrawer } from "@/components/cart/cart-drawer";

type SiteHeaderProps = {
  active?: "collection" | "story" | "contact";
};

export function SiteHeader({ active }: SiteHeaderProps) {
  const { itemCount, openCart } = useCart();

  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Clariva Jewellery">
          <span>CLARIVA</span>
          <small>JEWELLERY</small>
        </Link>

        <nav className="site-nav" aria-label="Navegação principal">
          <Link
            href="/collection"
            className={active === "collection" ? "active" : undefined}
          >
            Collection
          </Link>
          <Link
            href="/story"
            className={active === "story" ? "active" : undefined}
          >
            Our story
          </Link>
          <Link
            href="/contact"
            className={active === "contact" ? "active" : undefined}
          >
            Contact
          </Link>
          <button className="bag-button" type="button" onClick={openCart}>
            Bag <span>{itemCount}</span>
          </button>
        </nav>
      </header>
      <CartDrawer />
    </>
  );
}
