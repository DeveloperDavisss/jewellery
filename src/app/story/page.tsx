import { SiteHeader } from "@/components/layout/site-header";

export default function StoryPage() {
  return (
    <div className="site-shell">
      <SiteHeader active="story" />

      <main className="story-canvas">
        <article className="story-content">

          <h1>Jewelry created with purpose, precision, and permanence.</h1>

          <div className="story-copy">
            <p>
              Clariva stems from the vision of a jewelry designer interested in the relationship between material, memory, and form.
            </p>
            <p>
              Each piece begins as a thoughtful gesture toward the design. Precious metals,
              proportions, and finishes are meticulously crafted to transform
              jewelry into personal objects that transcend time.
            </p>
          </div>

          <p className="story-signature">The jeweller&apos;s vision</p>
        </article>
      </main>
    </div>
  );
}
