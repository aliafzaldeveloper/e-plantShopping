import React from "react";

export default function AboutUs() {
  return (
    <main className="page-container about-page">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1498814117408-e396f5507073?auto=format&fit=crop&w=1000&q=85"
          alt="Green plants arranged in a bright home"
        />
      </div>
      <section className="about-copy">
        <p className="eyebrow">A little about us</p>
        <h1>Helping you grow a greener home.</h1>
        <p>
          Paradise Nursery is an online plant shop created for people who want
          to bring more nature into their homes. We believe that plants can make
          a space feel fresh, calm, and welcoming.
        </p>
        <p>
          Our collection includes beautiful indoor plants, aromatic herbs, and
          useful medicinal plants. We make it easy to explore plants and find
          the right one for your space.
        </p>
        <p>
          Our goal is simple: make plant shopping easy and help every customer
          enjoy the beauty of nature.
        </p>
      </section>
    </main>
  );
}
