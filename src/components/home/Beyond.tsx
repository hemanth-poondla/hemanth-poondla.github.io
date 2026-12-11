import { Link } from "react-router-dom";
import { places, countries } from "@/components/travelPlaces";

const slug = (c: string) => c.toLowerCase().replace(/\s+/g, "-");

// Same photo lookup as before: drop <country-slug>.jpg into src/assets/travel to give a tile a photo.
const photoModules = import.meta.glob("../../assets/travel/*.jpg", { eager: true, import: "default" }) as Record<string, string>;
const photoFor = (country: string) =>
  Object.entries(photoModules).find(([path]) => path.endsWith(`/${slug(country)}.jpg`))?.[1];

// Portrait shots sit in wide tiles, so pick which band of the photo stays visible.
const focus: Record<string, string> = { India: "50% 48%", "South Africa": "50% 40%", UAE: "50% 40%" };

const ranked = countries
  .map((c) => ({ country: c, count: places.filter((p) => p.country === c).length }))
  .sort((a, b) => b.count - a.count);

export function Beyond() {
  return (
    <section className="beyond" id="beyond">
      <div className="wrap">
        <div className="beyond-grid">
          <div className="beyond-copy reveal">
            <div className="eyebrow">06 / The human behind the systems</div>
            <h2 className="section-title">Curiosity is the<br />common thread.</h2>
            <p>
              I build products because I like understanding how things work. I travel for the same reason: new routes, unfamiliar places, local stories and the people behind them. Home base is Hyderabad — everything else is a story, journaled on mywayaround.
            </p>
            <div className="hero-foot">
              <span><b>{places.length}</b> places explored</span><i className="dot"></i>
              <span><b>{countries.length}</b> countries so far</span><i className="dot"></i>
              <span><b>∞</b> routes left</span>
            </div>
            <Link className="stage-link" to="/about">See the map</Link>
          </div>
          <ul className="country-bars reveal" aria-label="Places by country">
            {ranked.map((r) => (
              <li key={r.country}>
                <span>{r.country}</span>
                <span className="bar"><i style={{ width: `${(r.count / ranked[0].count) * 100}%` }} /></span>
                <b>{r.count}</b>
              </li>
            ))}
          </ul>
        </div>
        <div className="travel-tiles reveal">
          {ranked.map((r, i) => {
            const photo = photoFor(r.country);
            return (
              <figure key={r.country} className={"travel-tile" + (i === 0 ? " big" : "")}>
                {photo && (
                  <img
                    src={photo}
                    alt={`${r.country}, from my travels`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: focus[r.country] ?? "center" }}
                  />
                )}
                <figcaption>
                  <small>{r.count} {r.count === 1 ? "place" : "places"}</small>
                  <b>{r.country}</b>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
