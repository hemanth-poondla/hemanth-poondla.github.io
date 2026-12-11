import { Layout } from "@/components/layout/Layout";
import { TravelMap } from "@/components/TravelMap";
import { Beyond } from "@/components/home/Beyond";
import { places, countries } from "@/components/travelPlaces";
import { useReveal } from "@/hooks/use-reveal";
import { ChessIcon, CricketIcon, TravelIcon, TrophyIcon, CrownIcon } from "@/components/icons/LifeIcons";
import profileImage from "@/assets/profile.webp";

const recognition = [
  { icon: <TrophyIcon />, title: "Rank 1 performer", desc: "Two years running at Temenos." },
  { icon: <CrownIcon />, title: "Office chess champion", desc: "Won the competition twice." },
];

const outside = [
  { icon: <ChessIcon />, title: "Chess", desc: "I play in a league." },
  { icon: <CricketIcon />, title: "Cricket", desc: "I captained my college team." },
  { icon: <TravelIcon />, title: "Travel", desc: `${places.length} places in ${countries.length} countries so far.` },
];

const beliefs = [
  "Cut documents by rule, not by paragraph, so a retrieved piece still says why it exists.",
  "A convincing demo and a dependable system are different things. Plan for the wrong answer.",
  "The person using the tool decides what ships.",
];

const About = () => {
  useReveal();
  return (
    <Layout>
      <div className="wrap">
        <section className="pg-hero reveal">
          <div className="about-hero">
            <div className="about-copy">
              <div className="eyebrow">About</div>
              <h1 className="section-title">Reliable first, clever second.</h1>
              <p>
                I'm an engineer in Hyderabad. I started in banking software, where a bug can move money the wrong way, so I learned to design for failure first.
              </p>
              <p>
                I carry that into AI work: ground the model in real data, verify before it answers, and assume it will sometimes be wrong. Away from the keyboard you'll find me at a chess board, on a cricket field, or planning the next trip.
              </p>
            </div>
            <figure className="about-photo" style={{ margin: 0 }}>
              <img src={profileImage} alt="Hemanth Poondla" />
              <figcaption><span>Hemanth Poondla</span><b>Hyderabad</b></figcaption>
            </figure>
          </div>
        </section>

        <section className="pg-sec reveal">
          <div className="about-split">
            <div>
              <h2 className="about-h">Recognition</h2>
              <ul className="fact-list">
                {recognition.map((a) => (
                  <li key={a.title}><span className="em">{a.icon}</span><div><h3>{a.title}</h3><p>{a.desc}</p></div></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="about-h">Outside work</h2>
              <ul className="fact-list">
                {outside.map((i) => (
                  <li key={i.title}><span className="em">{i.icon}</span><div><h3>{i.title}</h3><p>{i.desc}</p></div></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <Beyond />

      <div className="wrap">
        <section id="map" className="pg-sec reveal">
          <div className="pg-head"><div><h2>Where I've been</h2></div><p>{places.length} places in {countries.length} countries. Hyderabad is home. Tap a marker for details.</p></div>
          <div className="map-frame"><TravelMap /></div>
        </section>

        <section className="pg-sec reveal">
          <div className="pg-head"><div><h2>What I believe about building AI</h2></div></div>
          <ul className="belief-list">
            {beliefs.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>
      </div>
    </Layout>
  );
};

export default About;
