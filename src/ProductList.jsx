import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const plantSections = [
  {
    title: "Aromatic Plants",
    subtitle: "Fresh scents and a little calm for your home.",
    plants: [
      {
        id: 1,
        name: "Lavender",
        description: "A fragrant plant known for its soft purple flowers and calming scent.",
        price: 12,
        image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: 2,
        name: "Rosemary",
        description: "A fragrant herb with needle-like leaves, perfect for a sunny windowsill.",
        price: 10,
        image: "https://images.unsplash.com/photo-1600326145552-327f74b9c189?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: 3,
        name: "Mint",
        description: "A fresh-smelling herb that grows well in a bright spot with regular watering.",
        price: 8,
        image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=900&q=85"
      }
    ]
  },
  {
    title: "Medicinal Plants",
    subtitle: "Useful, easy-care plants with a long history of traditional use.",
    plants: [
      {
        id: 4,
        name: "Aloe Vera",
        description: "A hardy succulent with thick green leaves. It prefers bright, indirect light.",
        price: 14,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: 5,
        name: "Snake Plant",
        description: "A low-maintenance indoor plant with upright leaves and a bold look.",
        price: 18,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85"
      },
      {
        id: 6,
        name: "Peace Lily",
        description: "A graceful houseplant with deep green leaves and elegant white blooms.",
        price: 16,
        image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee?auto=format&fit=crop&w=900&q=85"
      }
    ]
  }
];

function PlantCard({ plant }) {
  const dispatch = useDispatch();

  return (
    <article className="plant-card">
      <div className="plant-image-wrap">
        <img src={plant.image} alt={plant.name} className="plant-image" />
        <span className="plant-tag">Indoor plant</span>
      </div>
      <div className="plant-card-content">
        <div className="plant-title-row">
          <h3>{plant.name}</h3>
          <span className="plant-price">${plant.price.toFixed(2)}</span>
        </div>
        <p>{plant.description}</p>
        <button className="add-button" onClick={() => dispatch(addItem(plant))}>
          Add to Cart <span>+</span>
        </button>
      </div>
    </article>
  );
}

export default function ProductList() {
  return (
    <main className="page-container products-page">
      <div className="page-heading">
        <p className="eyebrow">Find your new favourite</p>
        <h1>Plants for every space</h1>
        <p>Choose a plant and bring a fresh touch of nature into your home.</p>
      </div>

      {plantSections.map((section) => (
        <section className="plant-section" key={section.title}>
          <div className="section-heading">
            <div>
              <h2>{section.title}</h2>
              <p>{section.subtitle}</p>
            </div>
            <span className="section-line" />
          </div>
          <div className="plant-grid">
            {section.plants.map((plant) => (
              <PlantCard plant={plant} key={plant.id} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
