import { places } from "@/components/travelPlaces";

const slug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

// Drop <country-slug>.jpg into src/assets/travel to give a country a photo.
const photoModules = import.meta.glob("../../assets/travel/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const photoFor = (country: string) =>
  Object.entries(photoModules).find(([path]) => path.endsWith(`/${slug(country)}.jpg`))?.[1];
const countFor = (country: string) => places.filter((p) => p.country === country).length;

/** Two polaroids from the road. Lives on the About page. */
export function Beyond() {
  return (
    <section className="fx fx-beyond" id="beyond">
      <div className="fx-wrap fx-bgrid">
        <div className="reveal">
          <h2 className="fx-h2">I travel for the same reason I build.</h2>
          <p className="copy">I like understanding how things work: new routes, unfamiliar places, local stories and the people behind them.</p>
        </div>
        <div className="fx-polas reveal">
          <figure className="fx-pola a">
            <img src={photoFor("Kazakhstan")} alt="Kazakhstan, from my travels" loading="lazy" decoding="async" />
            <figcaption className="fx-cap"><span>Kazakhstan</span><span>{countFor("Kazakhstan")} places</span></figcaption>
          </figure>
          <figure className="fx-pola b">
            <img src={photoFor("India")} alt="India, from my travels" loading="lazy" decoding="async" style={{ objectPosition: "50% 48%" }} />
            <figcaption className="fx-cap"><span>India</span><span>{countFor("India")} places</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
