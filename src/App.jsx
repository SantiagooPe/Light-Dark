import ThemeProvider from "./components/ThemeProvider";
import Header from "./components/Header";
import "./index.css";

const cards = [
  {
    id: 1,
    title: "Iron Maiden (1980)",
    text: "Álbum debut con Paul Di'Anno y clásicos como Phantom of the Opera.",
  },
  {
    id: 2,
    title: "Killers (1981)",
    text: "Segundo disco, sonido más agresivo, producido por Martin Birch.",
  },
  {
    id: 3,
    title: "The Number of the Beast (1982)",
    text: "Primer disco con Bruce Dickinson, contiene el himno Run to the Hills.",
  },
  {
    id: 4,
    title: "Piece of Mind (1983)",
    text: "Clásico absoluto, The Trooper sale de acá.",
  },
  {
    id: 5,
    title: "Powerslave (1984)",
    text: "Época dorada, con Aces High y Rime of the Ancient Mariner.",
  },
];

function App() {
  return (
    <ThemeProvider>
      <div className="app">
        <Header />

        <main className="cards-container">
          {cards.map((card) => (
            <section key={card.id} className="card">
              <h2 className="card__title">{card.title}</h2>
              <p className="card__text">{card.text}</p>
            </section>
          ))}
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
