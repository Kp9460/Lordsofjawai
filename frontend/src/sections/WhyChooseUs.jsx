import {
  Binoculars,
  Compass,
  HeartHandshake,
  Camera,
  ArrowUpRight,
} from "lucide-react";
import "./WhyChooseUs.css";
import { Link } from "react-router-dom";

const features = [
  {
    id: 1,
    number: "01",
    icon: Binoculars,
    title: "Wildlife Encounters",
    description:
      "Explore Jawai's remarkable wilderness with opportunities to observe leopards in their natural habitat.",
  },
  {
    id: 2,
    number: "02",
    icon: Compass,
    title: "Local Expertise",
    description:
      "Discover hidden trails and local wildlife insights with experienced guides who know the region.",
  },
  {
    id: 3,
    number: "03",
    icon: HeartHandshake,
    title: "Personal Experience",
    description:
      "Enjoy a welcoming safari experience designed around your interests and the beauty of Jawai.",
  },
  {
    id: 4,
    number: "04",
    icon: Camera,
    title: "Unforgettable Moments",
    description:
      "Capture dramatic landscapes, golden sunsets and memorable moments in the wilderness.",
  },
];

function WhyChooseUs() {
  return (
    <section className="why-us section" id="why-choose-us">
      <div className="container">

        {/* Section Heading */}
        <div className="why-us-heading">
          <span className="why-us-eyebrow">
            <span className="why-us-eyebrow-line"></span>
            THE JAWAI DIFFERENCE
          </span>

          <h2 className="why-us-title">
            More Than A Safari,
            <br />
            <span>A Connection With Nature.</span>
          </h2>

          <p className="why-us-description">
            Every journey is an opportunity to experience the wild
            differently. Discover what makes exploring Jawai special.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="why-us-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article className="why-us-card" key={feature.id}>
                <div className="why-us-card-top">
                  <div className="why-us-icon">
                    <Icon size={25} strokeWidth={1.5} />
                  </div>

                  <span className="why-us-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="why-us-card-bottom">
                  <span>DISCOVER JAWAI</span>
                  <ArrowUpRight size={17} />
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="why-us-banner">
          <div className="why-us-banner-content">
            <span>YOUR NEXT ADVENTURE STARTS HERE</span>
 
            <h3>
              The wilderness is calling.
              <br />
              <em>Are you ready?</em>
            </h3>
          </div>

          <Link to="/safaris" className="why-us-banner-button">
            Explore Safari Packages
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;