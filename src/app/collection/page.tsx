"use client";

import { SiteHeader } from "@/components/layout/site-header";
import { useCart } from "@/components/cart/cart-context";

export default function CollectionPage() {
  const { addItem } = useCart();

  return (
    <div className="site-shell">
      <SiteHeader active="collection" />
      <main className="collection-canvas">
        <button
          className="collection-add-button"
          type="button"
          onClick={() =>
            addItem({
              id: "signature-ring",
              name: "Signature Ring",
              price: 8900,
            })
          }
        >
          Add Signature Ring
        </button>
        <div className="feature-caption">
          <p>
            Signature Collection
            <br />
            Fine Jewellery December 2027
          </p>
        </div>
      </main>
    </div>
  );
}
