import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <div className="site-shell">
      <SiteHeader active="collection" />

      <main className="collection-canvas" id="collection">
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
