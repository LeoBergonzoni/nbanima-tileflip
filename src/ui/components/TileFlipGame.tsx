import React, { useEffect, useState } from "react";
import backImg from "../../../assets/nbanima-tiles/back.png";
import img1 from "../../../assets/nbanima-tiles/1.png";
import img2 from "../../../assets/nbanima-tiles/2.png";
import img3 from "../../../assets/nbanima-tiles/3.png";
import img4 from "../../../assets/nbanima-tiles/4.png";
import img5 from "../../../assets/nbanima-tiles/5.png";
import img6 from "../../../assets/nbanima-tiles/6.png";
import img7 from "../../../assets/nbanima-tiles/7.png";
import img8 from "../../../assets/nbanima-tiles/8.png";

type Card = {
  id: number;
  image: string;
  matched: boolean;
  flipped: boolean;
};

const FACES: string[] = [img1, img2, img3, img4, img5, img6, img7, img8];
const BACK_IMAGE = backImg;

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const TileFlipGame: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [isLocked, setIsLocked] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const baseCards: Card[] = FACES.flatMap((image, index) => [
      { id: index * 2, image, matched: false, flipped: false },
      { id: index * 2 + 1, image, matched: false, flipped: false },
    ]);

    const shuffled = shuffleArray(baseCards);
    setCards(shuffled);
    setFlippedIndices([]);
    setIsLocked(false);
    setMoves(0);
    setMatches(0);
  };

  const handleCardClick = (idx: number) => {
    if (isLocked) return;
    const card = cards[idx];
    if (card.flipped || card.matched) return;

    const newCards = [...cards];
    newCards[idx] = { ...card, flipped: true };
    const newFlipped = [...flippedIndices, idx];

    setCards(newCards);
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setIsLocked(true);
      setMoves((m) => m + 1);

      const [firstIdx, secondIdx] = newFlipped;
      const firstCard = newCards[firstIdx];
      const secondCard = newCards[secondIdx];

      if (firstCard.image === secondCard.image) {
        // match
        setTimeout(() => {
          const updated = [...newCards];
          updated[firstIdx] = { ...firstCard, matched: true };
          updated[secondIdx] = { ...secondCard, matched: true };

          setCards(updated);
          setFlippedIndices([]);
          setIsLocked(false);
          setMatches((prev) => prev + 1);
        }, 400);
      } else {
        // no match
        setTimeout(() => {
          const updated = [...newCards];
          updated[firstIdx] = { ...firstCard, flipped: false };
          updated[secondIdx] = { ...secondCard, flipped: false };

          setCards(updated);
          setFlippedIndices([]);
          setIsLocked(false);
        }, 600);
      }
    }
  };

  const allMatched = matches === FACES.length;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "radial-gradient(circle at top, #020617 0%, #020617 40%, #020617 100%)",
        color: "#e5e7eb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
        padding: "1.5rem",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 560,
          backgroundColor: "#020617",
          borderRadius: 24,
          padding: "1.5rem",
          boxShadow: "0 18px 45px rgba(0,0,0,0.6)",
          border: "1px solid rgba(148, 163, 184, 0.16)",
        }}
      >
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
            gap: "0.75rem",
          }}
        >
          <div>
            <h1
              style={{
                fontSize: "1.15rem",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#facc15",
              }}
            >
              NBAnima – Tile Flip
            </h1>
            <p
              style={{
                fontSize: "0.85rem",
                color: "#9ca3af",
                marginTop: "0.25rem",
              }}
            >
              Trova tutte le 8 coppie di card NBAnima.
            </p>
          </div>

          <button
            onClick={resetGame}
            style={{
              padding: "0.35rem 0.9rem",
              borderRadius: 999,
              border: "1px solid rgba(248, 250, 252, 0.18)",
              background:
                "linear-gradient(135deg, rgba(248, 250, 252, 0.10), rgba(148, 163, 184, 0.10))",
              color: "#e5e7eb",
              fontSize: "0.8rem",
              fontWeight: 600,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            ↺ Reset
          </button>
        </header>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "0.75rem",
            fontSize: "0.8rem",
            color: "#9ca3af",
            marginBottom: "1rem",
          }}
        >
          <span>
            Mosse: <strong style={{ color: "#e5e7eb" }}>{moves}</strong>
          </span>
          <span>
            Coppie trovate: <strong style={{ color: "#e5e7eb" }}>{matches}/8</strong>
          </span>
          {allMatched && (
            <span style={{ color: "#22c55e", fontWeight: 600 }}>✔ Completato!</span>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "0.75rem",
          }}
        >
          {cards.map((card, idx) => {
            const showFront = card.flipped || card.matched;
            return (
              <button
                key={card.id}
                onClick={() => handleCardClick(idx)}
                disabled={card.matched || isLocked}
                style={{
                  position: "relative",
                  width: "100%",
                  paddingBottom: "100%",
                  borderRadius: 20,
                  border: "none",
                  cursor: card.matched ? "default" : "pointer",
                  background: "transparent",
                  perspective: 800,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 20,
                    transformStyle: "preserve-3d",
                    transition: "transform 0.35s ease",
                    transform: showFront ? "rotateY(180deg)" : "rotateY(0deg)",
                    boxShadow: card.matched
                      ? "0 0 0 2px rgba(34, 197, 94, 0.7), 0 14px 30px rgba(0,0,0,0.6)"
                      : "0 10px 24px rgba(15,23,42,0.9)",
                  }}
                >
                  {/* Retro */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 20,
                      backfaceVisibility: "hidden",
                      overflow: "hidden",
                      background:
                        "radial-gradient(circle at top, #0284c7 0%, #1d4ed8 40%, #020617 100%)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "1px solid rgba(148, 163, 184, 0.5)",
                    }}
                  >
                    <img
                      src={BACK_IMAGE}
                      alt="Retro tessera"
                      style={{
                        width: "82%",
                        height: "82%",
                        objectFit: "cover",
                        borderRadius: 16,
                      }}
                    />
                  </div>

                  {/* Fronte */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 20,
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                      overflow: "hidden",
                      backgroundColor: "#020617",
                      border: card.matched
                        ? "1px solid rgba(34, 197, 94, 0.7)"
                        : "1px solid rgba(148, 163, 184, 0.6)",
                    }}
                  >
                    <img
                      src={card.image}
                      alt="Card NBAnima"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TileFlipGame;