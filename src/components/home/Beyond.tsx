import { Link } from "react-router-dom";
import { places, countries } from "@/components/travelPlaces";

const slug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

// Drop <country-slug>.jpg into src/assets/travel to give a country a photo.
const photoModules = import.meta.glob("../../assets/travel/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const photoFor = (country: string) =>
  Object.entries(photoModules).find(([path]) => path.endsWith(`/${slug(country)}.jpg`))?.[1];
const countFor = (country: string) => places.filter((p) => p.country === country).length;

export function Beyond() {
  return (
    <section className="fx fx-beyond" id="beyond">
      <div className="fx-wrap fx-bgrid">
        <div className="reveal">
          <p className="fx-label fx-eyebrow">06 / The human behind the systems</p>
          <h2 className="fx-h2">Curiosity is the <span className="p">common thread.</span></h2>
          <p className="copy">I build products because I like understanding how things work. I travel for the same reason: new routes, unfamiliar places, local stories and the people behind them. The map keeps getting bigger — in code and outside it.</p>
          <dl className="fx-stats sm">
            <div><dt>places explored</dt><dd>{places.length}</dd></div>
            <div><dt>countries so far</dt><dd>{countries.length}</dd></div>
            <div><dt>routes left</dt><dd className="p">∞</dd></div>
          </dl>
          <Link className="fx-label fx-more" to="/about#map">See the map →</Link>
        </div>
        <div className="fx-polas reveal">
          <figure className="fx-pola a">
            <img src={photoFor("Kazakhstan")} alt="Kazakhstan, from my travels" loading="lazy" decoding="async" />
            <figcaption className="fx-cap"><span>Kazakhstan / field notes</span><span>{countFor("Kazakhstan")} places</span></figcaption>
          </figure>
          <figure className="fx-pola b">
            <img src={photoFor("India")} alt="India, from my travels" loading="lazy" decoding="async" style={{ objectPosition: "50% 48%" }} />
            <figcaption className="fx-cap"><span>India / home routes</span><span>{countFor("India")} places</span></figcaption>
          </figure>
          <p className="fx-stamp fx-label">Keep moving ↗</p>
        </div>
      </div>
    </section>
  );
}
