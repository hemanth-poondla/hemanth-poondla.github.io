import { Layout } from "@/components/layout/Layout";
import { TravelMap } from "@/components/TravelMap";
import { places, countries } from "@/components/travelPlaces";
import { useReveal } from "@/hooks/use-reveal";
import { ChessIcon, CricketIcon, MusicIcon, TravelIcon, BookIcon, TrophyIcon, CrownIcon, StarIcon } from "@/components/icons/LifeIcons";
import profileImage from "@/assets/profile.webp";

const achievements = [
  { icon: <TrophyIcon />, title: "Rank 1 Performer", desc: "Top rank two consecutive years at Temenos" },
  { icon: <CrownIcon />, title: "Chess Champion", desc: "Won the office-level competition twice" },
  { icon: <StarIcon />, title: "HackerRank Stars", desc: "Silver 3★ Problem Solving, 4★ Python" },
];

const interests = [
  { icon: <ChessIcon />, title: "Chess", desc: "Elite league player. Strategy is my playground." },
  { icon: <CricketIcon />, title: "Cricket", desc: "Former college captain. Weekend warrior." },
  { icon: <MusicIcon />, title: "Music", desc: "Diverse genres keep me in the zone." },
  { icon: <TravelIcon />, title: "Travel", desc: `${places.length} places across ${countries.length} countries.` },
  { icon: <BookIcon />, title: "Philosophy", desc: "Traditional values, modern perspective." },
];

const lessons = [
  { n: "01", text: "Quality over quantity, always." },
  { n: "02", text: "Stay curious, stay humble." },
  { n: "03", text: "Family first, everything else follows." },
  { n: "04", text: "Hard work beats talent when talent doesn't work hard." },
  { n: "05", text: "Every place has a story. Listen to it." },
];

const About = () => {
  useReveal();
  return (
    <Layout>
      <div className="wrap">
        <section className="pg-hero reveal">
          <div className="about-hero">
            <div className="about-copy">
              <div className="eyebrow">About / Hyderabad, India</div>
              <h1 className="section-title">Reliable first, <span className="orange">clever</span> second.</h1>
              <p>
                I spent six years building banking software — Trade Finance, payments, corporate origination — the kind of systems where a bug doesn't just annoy someone, it moves money the wrong way.
              </p>
              <p>
                That taught me something most demos never do: <strong>reliability isn't a feature you bolt on at the end</strong>. You design for the failure cases first. When I started building with LLMs — an AI code-review tool and a RAG docs assistant for my team at Temenos — I brought the same instinct. Ground the model in real data. Verify before you answer. Assume it will be wrong sometimes, and design for that.
              </p>
              <p>
                Five live products later, that's still how I work. Born and raised in Hyderabad, rooted in Indian traditions, and endlessly curious about the world — when I'm not wiring up LLMs you'll find me plotting my next chess move, planning the next trip, or cheering for cricket.
              </p>
            </div>
            <figure className="about-photo" style={{ margin: 0 }}>
              <img src={profileImage} alt="Hemanth Poondla" />
              <figcaption><span>Hemanth Poondla</span><b>Hyderabad</b></figcaption>
            </figure>
          </div>
        </section>

        <section className="pg-sec reveal">
          <div className="pg-head"><div><div className="eyebrow">01 / Recognition</div><h2>Small wins that stuck.</h2></div></div>
          <div className="cell-grid c3">
            {achievements.map((a, i) => (
              <div key={a.title} className="cell"><span className="n">0{i + 1}</span><span className="em">{a.icon}</span><h3>{a.title}</h3><p>{a.desc}</p></div>
            ))}
          </div>
        </section>

        <section className="pg-sec reveal">
          <div className="pg-head"><div><div className="eyebrow">02 / Beyond code</div><h2>What keeps me going.</h2></div><p>Life is more than just work.</p></div>
          <div className="cell-grid c5">
            {interests.map((i) => (
              <div key={i.title} className="cell"><span className="em">{i.icon}</span><h3>{i.title}</h3><p>{i.desc}</p></div>
            ))}
          </div>
        </section>

        <section id="map" className="pg-sec reveal">
          <div className="pg-head"><div><div className="eyebrow">03 / Places visited</div><h2>The map.</h2></div><p>{places.length} places across {countries.length} countries — home base Hyderabad. Click a marker.</p></div>
          <div className="map-frame"><TravelMap /></div>
        </section>

        <section className="pg-sec reveal">
          <div className="pg-head"><div><div className="eyebrow">04 / Principles</div><h2>My code of life.</h2></div></div>
          <div className="lesson-list">
            {lessons.map((l) => (
              <div key={l.n} className="lesson"><span>{l.n}</span><p>“{l.text}”</p></div>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default About;
