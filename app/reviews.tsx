import { useRef, useState } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { writeReview } from "./menu";

const reviews = [
  {
    photo: "warley",
    name: "Warley Cruz",
    stars: 5,
    quote:
      "Lugar extraordinário, atendimento excelente os lanches artesanais são mais do que perfeitos. Ótimo lugar para ir com amigos ou família.",
  },
  {
    photo: "junia",
    name: "Junia",
    stars: 5,
    quote:
      "Gostei da comida. A porção de picanha é uma delícia e bem servida. Chega saindo fumaça na sua mesa mesmo.",
    more: [
      "O local é bonito e organizado, os banheiros são limpos e o atendimento dos garçons é excelente. Eles são muito gentis e educados.",
      "Gostei também que a música não é alta (odeio) e não fica tocando aqueles arrochas horríveis, como já vi em outros estabelecimentos, e fiquei doida para ir embora.",
      "Excelente opção para ir com a família e comer bem. ⭐ ⭐ ⭐ ⭐ ⭐",
    ],
  },
  {
    photo: "breno",
    name: "Breno Ataides",
    stars: 5,
    quote:
      "Ambiente acolhedor, inovador, com músicas agradáveis. Atendimento pelos garçons nota 1000. Cerveja gelada e um excelente hambúrguer.",
  },
  {
    photo: "ana",
    name: "Ana Cambraia",
    stars: 5,
    quote:
      "Excelente atendimento, profissionais atenciosos e sanduíche delicioso! Ambiente muito agradável. Parabéns!",
  },
  {
    photo: "brabox",
    name: "LGH- BRABOX",
    stars: 5,
    quote:
      "Galera gente boa de mais, entregadores super gente fina. Parabéns aos trabalhadores deste local, Deus abençoe cada um de vocês, Eduardo, amose villa e sua galera",
  },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [full, setFull] = useState(false);
  const origin = useRef<{ x: number; y: number } | null>(null);
  const controls = useRef<HTMLDivElement>(null);
  const current = reviews[index];
  function select(i: number) {
    if (controls.current && controls.current.getBoundingClientRect().top < 72)
      controls.current.scrollIntoView({ block: "center" });
    setFull(false);
    setIndex((i + reviews.length) % reviews.length);
  }
  return (
    <section
      id="avaliacoes"
      aria-labelledby="review-name"
      aria-roledescription="carrossel"
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const next =
            (index + (event.key === "ArrowRight" ? 1 : -1) + reviews.length) %
            reviews.length;
          select(next);
          if ((event.target as Element).closest(".faces"))
            controls.current
              ?.querySelectorAll<HTMLButtonElement>(".faces button")
              [next].focus({ preventScroll: true });
        }
      }}
    >
      <div className="shell reviewsBody">
        <p className="reviewSource">
          <img src="/google-g.svg" width="34" height="34" alt="" />
          Avaliações do Google
        </p>
        <h2 id="review-name">
          O que a{" "}
          <span>
            galera
            <svg
              aria-hidden="true"
              viewBox="0 0 240 23"
              preserveAspectRatio="none"
            >
              <path
                d="M4 17Q86 -2 234 9Q241 11 232 14Q109 9 6 22Q-1 22 4 17"
                fill="currentColor"
              />
            </svg>
          </span>{" "}
          achou?
        </h2>
        <div
          className="reader"
          onTouchStart={(e) => {
            const t = e.touches[0];
            origin.current =
              e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
          }}
          onTouchCancel={() => {
            origin.current = null;
          }}
          onTouchEnd={(e) => {
            if (!origin.current) return;
            const t = e.changedTouches[0],
              dx = t.clientX - origin.current.x,
              dy = t.clientY - origin.current.y;
            origin.current = null;
            if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy))
              select(index + (dx < 0 ? 1 : -1));
          }}
        >
          <div className="readerControls" ref={controls}>
            <button
              aria-label="Avaliação anterior"
              className="flip"
              onClick={() => select(index - 1)}
            >
              <ChevronLeft />
            </button>
            <div className="faces">
              {reviews.map((r, i) => (
                <button
                  key={r.photo}
                  aria-label={"Ler avaliação de " + r.name}
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                >
                  <img
                    alt=""
                    loading="lazy"
                    src={"/avaliacoes/" + r.photo + ".webp"}
                    width="81"
                    height="81"
                  />
                </button>
              ))}
            </div>
            <button
              aria-label="Próxima avaliação"
              className="flip"
              onClick={() => select(index + 1)}
            >
              <ChevronRight />
            </button>
          </div>
          <div aria-live="polite" aria-atomic="true">
            <motion.figure
              key={current.photo}
              initial={{ opacity: 0.45, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.26 }}
            >
              <figcaption>
                <strong>{current.name}</strong>
                <span
                  className="reviewStars"
                  role="img"
                  aria-label={current.stars + " de 5 estrelas no Google"}
                >
                  {Array.from({ length: current.stars }, (_, i) => (
                    <Star
                      aria-hidden="true"
                      key={i}
                      size={21}
                      fill="currentColor"
                    />
                  ))}
                </span>
              </figcaption>
              <blockquote className={full ? "extended" : ""} id="quote">
                <p>
                  “{current.quote}
                  {current.more ? (full ? "" : " […]”") : "”"}
                </p>
                {full &&
                  current.more?.map((line, i, all) => (
                    <p key={i}>
                      {line}
                      {i === all.length - 1 ? "”" : ""}
                    </p>
                  ))}
              </blockquote>
            </motion.figure>
          </div>
          {current.more && (
            <button
              className="readAll"
              aria-controls="quote"
              aria-expanded={full}
              onClick={() => {
                if (full) select(index);
                else setFull(true);
              }}
            >
              {full ? "Mostrar menos" : "Ler avaliação completa"}
            </button>
          )}
        </div>
        <a
          className="pill googleReviews"
          href={writeReview}
          target="_blank"
          rel="noreferrer"
        >
          Avalie a Villa no Google
        </a>
      </div>
    </section>
  );
}
