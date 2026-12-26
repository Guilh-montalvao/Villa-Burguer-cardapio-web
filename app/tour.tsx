import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { Play, X } from "lucide-react";

const films = [
  {
    key: "espaco",
    name: "Por dentro da Villa",
    alt: "Da fachada iluminada ao salão, com mesas, letreiro de neon e jardim interno.",
  },
  {
    key: "noite",
    name: "Uma noite na Villa",
    alt: "A fachada e as mesas ocupadas por famílias e grupos de amigos à noite.",
  },
];
type Film = (typeof films)[number];
function Cinema({ film, close }: { film: Film | null; close: () => void }) {
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!film) return;
    const element = modal.current!;
    element.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = previous;
    };
  }, [film]);
  return (
    <dialog
      className="cinema"
      aria-label={film?.name}
      ref={modal}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === modal.current) close();
      }}
    >
      {film && (
        <div>
          <div className="filmHeader">
            <strong>{film.name}</strong>
            <button aria-label="Fechar vídeo" onClick={() => close()}>
              <X />
            </button>
          </div>
          <video
            controls
            autoPlay
            muted
            playsInline
            poster={"/" + film.key + ".webp"}
            src={"/" + film.key + ".mp4"}
            aria-label={film.alt}
          />
        </div>
      )}
    </dialog>
  );
}

export default function Tour() {
  const [film, setFilm] = useState<Film | null>(null);
  return (
    <>
      <div className="photos">
        {films.map((f) => (
          <button
            className={"film " + f.key}
            key={f.key}
            onClick={() => setFilm(f)}
            aria-label={"Assistir a " + f.name}
          >
            <img src={"/" + f.key + ".webp"} alt="" loading="lazy" />
            <span>
              <Play fill="currentColor" size={19} />
              {f.name}
            </span>
          </button>
        ))}
      </div>
      <Cinema film={film} close={() => setFilm(null)} />
    </>
  );
}

const kidsFilm = {
  key: "kids",
  name: "Espaço Villa Kids",
  alt: "A porta de vidro dá para uma sala colorida com escorregadores azuis, fliperama, mesa de air hockey e um simulador de corrida. Vídeo sem som.",
};
export function Kids() {
  const [open, setOpen] = useState(false);
  return (
    <section id="kids" aria-labelledby="kids-name">
      <div className="shell playZone">
        <div className="playIntro">
          <p className="hand">Pra vir com a família</p>
          <h2 id="kids-name">
            Espaço
            <br />
            Villa{" "}
            <span className="kidsLetters">
              {[..."Kids"].map((c) => (
                <span key={c}>{c}</span>
              ))}
            </span>
          </h2>
          <p className="kidsText">
            Quem vai primeiro no escorregador? E quem topa uma corrida? No
            cantinho da criançada tem também fliperama e uma mesa de air hockey
            pra disputar em dupla.
          </p>
        </div>
        <motion.div
          className="playStack"
          initial={{ y: 26 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.58 }}
        >
          <button
            className="kidFrames"
            aria-label="Ver vídeo do Espaço Villa Kids"
            onClick={() => setOpen(true)}
          >
            {["corrida", "fliperama", "kids"].map((key, i) => (
              <motion.span
                key={key}
                className={"snap snap" + i}
                initial={{ rotate: 0, x: 0 }}
                whileInView={{
                  rotate: [-14, 14, -3][i],
                  x: ["-69%", "69%", "0%"][i],
                }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  type: "spring",
                  stiffness: 88,
                  damping: 15,
                  delay: 0.08,
                }}
              >
                <img
                  alt=""
                  src={"/" + key + ".webp"}
                  loading="lazy"
                  width={480}
                  height={610}
                />
              </motion.span>
            ))}
            <span className="kidsPlay">
              <Play fill="currentColor" />
            </span>
            <svg
              className="happyStar"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M52 13Q60 -3 68 13L81 37L108 41Q121 44 111 55L91 75L95 103Q97 116 84 110L60 97L34 110Q20 116 24 100L28 75L8 54Q-1 43 13 41L40 37Z"
                fill="#ffd13a"
                stroke="#fff6df"
                strokeWidth="8"
                strokeLinejoin="round"
              />
              <g fill="#19140e">
                <ellipse cx="49" cy="55" rx="4" ry="8" />
                <ellipse cx="70" cy="55" rx="4" ry="8" />
              </g>
              <path
                d="M39 68Q61 96 81 68M36 70L42 65M78 65L84 70"
                stroke="#19140e"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
            <svg
              className="pad"
              viewBox="0 0 160 115"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M35 16Q50 10 67 19H93Q121 7 135 27Q145 43 152 83Q155 107 135 106Q127 106 106 82H54Q33 106 25 106Q4 107 8 83Q13 48 23 28Q27 20 35 16Z"
                fill="#ff6445"
                stroke="#fff6df"
                strokeWidth="9"
              />
              <path
                d="M44 32V65M28 48H60"
                stroke="#231932"
                strokeLinecap="round"
                strokeWidth="12"
              />
              <circle cx="103" cy="54" r="9" fill="#ffd03d" />
              <circle cx="123" cy="39" r="9" fill="#fff6df" />
              <path
                d="M74 65H87"
                stroke="#271934"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </motion.div>
        <button className="pill playTour" onClick={() => setOpen(true)}>
          <Play fill="currentColor" size={18} /> Assistir ao tour{" "}
          <span>0:25</span>
        </button>
      </div>
      <Cinema film={open ? kidsFilm : null} close={() => setOpen(false)} />
    </section>
  );
}
