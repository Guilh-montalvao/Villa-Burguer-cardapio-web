"use client";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  ShoppingBag,
  MapPin,
  Menu,
  X,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flame,
  IceCreamBowl,
  Sparkles,
  Plus,
  Minus,
  Search,
  Instagram,
  Clock3,
  Trash2,
  MessageCircle,
  CupSoda,
  CakeSlice,
  Pencil,
} from "lucide-react";
import {
  menu,
  features,
  extras,
  amount,
  currency,
  sum,
  order,
  details,
  wa,
  maps,
  insta,
  groups,
  type Product,
  type Line,
} from "./menu";
import Tour, { Kids } from "./tour";
import Reviews from "./reviews";
import Intro from "./intro";
const picanha = features[1];
const scenes = [
  {
    bg: "#ffad10",
    light: "#ffce42",
    title: "BRAVO",
    note: "Molho especial",
    tag: "Defumado • 170 g",
    action: "Quero esse",
    slogan: ["Amor à primeira", "mordida!"],
    things: [0, 1, 2],
  },
  {
    bg: "#e63b35",
    light: "#ffaaa6",
    title: "PICANHA",
    note: "Na chapa",
    tag: "Picanha na chapa",
    action: "Quero essa",
    slogan: ["Feita pra", "dividir!"],
    things: [6, 0, 7],
  },
  {
    bg: "#f697ad",
    light: "#ffc9da",
    title: "PETIT GÂTEAU",
    note: "Com sorvete",
    tag: "Petit gâteau",
    action: "Quero esse",
    slogan: ["Só mais uma", "colherada!"],
    things: [4, 5, 5],
  },
  {
    bg: "#56c3f9",
    light: "#c4ecff",
    title: "VILLA KIDS",
    note: "Com Fini e Danoninho",
    tag: "Combo Kids • 90 g",
    action: "Quero esse",
    slogan: ["Diversão em cada", "mordida!"],
    things: [8, 10, 9],
  },
];
function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Villa Burguer, início">
      <img src="/villa-preta.png" width="320" height="307" alt="" />
      <span>
        VILLA<b>BURGUER</b>
      </span>
    </a>
  );
}
function MenuTools({
  query,
  group,
  onSearch,
  onCategory,
}: {
  query: string;
  group: number;
  onSearch: (value: string) => void;
  onCategory: (index: number) => void;
}) {
  const start = useRef<HTMLDivElement>(null);
  const toolbar = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ before: false, after: false });
  useEffect(() => {
    const bar = toolbar.current!,
      marker = start.current!,
      row = tabs.current!;
    const updateEdges = () => {
      const before = row.scrollLeft > 2,
        after = row.scrollLeft + row.clientWidth < row.scrollWidth - 2;
      setEdges((old) =>
        old.before === before && old.after === after ? old : { before, after },
      );
    };
    const resize = new ResizeObserver(() => {
      bar.parentElement!.style.setProperty(
        "--filters-height",
        bar.offsetHeight + "px",
      );
      updateEdges();
    });
    resize.observe(bar);
    resize.observe(row);
    for (const btn of row.children) resize.observe(btn);
    row.addEventListener("scroll", updateEdges, { passive: true });
    const pin = new IntersectionObserver(
      ([entry]) => {
        bar.classList.toggle("pinned", entry.boundingClientRect.top < 72);
      },
      { rootMargin: "-72px 0px 0px 0px" },
    );
    pin.observe(marker);
    return () => {
      resize.disconnect();
      pin.disconnect();
      row.removeEventListener("scroll", updateEdges);
    };
  }, []);
  function showFirst() {
    // Alinha a nova lista depois que o React atualiza a altura do cardápio.
    requestAnimationFrame(() => {
      start.current?.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }
  function move(direction: number) {
    const row = tabs.current!;
    row.scrollBy({ left: direction * row.clientWidth * 0.72 });
  }
  return (
    <>
      <div ref={start} className="menuStart" aria-hidden="true" />
      <div ref={toolbar} className="menuTools">
        <div
          className="search"
          role="search"
          onClick={() => input.current?.focus({ preventScroll: true })}
        >
          <Search size={21} />
          <input
            ref={input}
            type="search"
            aria-label="Buscar no cardápio"
            placeholder="Buscar prato ou ingrediente"
            enterKeyHint="search"
            value={query}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.currentTarget.blur();
                showFirst();
              }
            }}
            onChange={(e) => {
              showFirst();
              onSearch(e.target.value);
            }}
          />
          {query && (
            <button
              aria-label="Limpar busca"
              onClick={() => {
                showFirst();
                onSearch("");
              }}
            >
              <X size={18} />
            </button>
          )}
        </div>
        <div className="categoryTrack">
          {edges.before && (
            <button
              aria-label="Categorias anteriores"
              className="moreTabs prevTabs"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={19} />
            </button>
          )}
          <div
            className="tabs"
            ref={tabs}
            role="group"
            aria-label="Categorias do cardápio"
          >
            {groups.map((g, i) => (
              <button
                key={g}
                aria-pressed={!query.trim() && i === group}
                onClick={(e) => {
                  showFirst();
                  const row = tabs.current!,
                    button = e.currentTarget;
                  row.scrollTo({
                    left:
                      button.offsetLeft +
                      (button.offsetWidth - row.clientWidth) / 2,
                  });
                  onCategory(i);
                }}
              >
                {i === 0 ? "Todos" : g}
              </button>
            ))}
          </div>
          {edges.after && (
            <button
              aria-label="Mais categorias"
              className="moreTabs nextTabs"
              onClick={() => move(1)}
            >
              <ChevronRight size={19} />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
function Picture({ p }: { p: Product }) {
  if (p.photo)
    return (
      <img
        src={"/" + p.photo + ".webp"}
        alt={p.name}
        data-inteiro=""
        className="product"
      />
    );
  if (p.pic) {
    const [x, y, w, h] = p.pic;
    return (
      <span
        role="img"
        aria-label={p.name}
        className="crop"
        style={{
          aspectRatio: w + "/" + h,
          backgroundImage:
            "url(/" + (p.group < 3 ? "lanches" : "mais") + ".webp)",
          backgroundSize: (1080 / w) * 100 + "% auto",
          backgroundPosition:
            (x / (1080 - w)) * 100 +
            "% " +
            (y / ((p.group < 3 ? 1479 : 1470) - h)) * 100 +
            "%",
        }}
      />
    );
  }
  return p.group === 4 ? <CupSoda size={38} /> : <CakeSlice size={38} />;
}
// Adaptação em React do movimento entre paradas de Site de Produto, © 2026 Enzo Barbatto — Sparo.
function useLanding(index: number, active: boolean) {
  const reduce = useReducedMotion();
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>(".stage")!,
      origin = document.querySelector<HTMLElement>(".anchor")!,
      traveler = document.querySelector<HTMLElement>(".traveler")!,
      target = document.querySelector<HTMLElement>(
        '[data-parada="' + index + '"]',
      );
    if (!target || !active || reduce) return;
    const main = hero.parentElement!;
    const stacked = window.matchMedia("(max-width: 800px)");
    let frame = 0,
      dx = 0,
      dy = 0,
      ratio = 1,
      start = 0,
      end = 1,
      bend = 0,
      narrow = false,
      lastProgress = -1;

    const draw = () => {
      frame = 0;
      const t = Math.min(
        1,
        Math.max(0, (window.scrollY - start) / (end - start)),
      );
      if (t === lastProgress) return;
      lastProgress = t;
      const s = t * t * (3 - 2 * t);
      const arc = Math.sin(t * Math.PI);
      // Na coluna única a foto cruza a busca antes de entrar no cartão.
      const reveal = narrow ? (t - 0.88) / 0.11 : (t - 0.73) / 0.16;
      const slogan = narrow
        ? Math.min((t - 0.43) * 12, (0.65 - t) * 12)
        : Math.min((t - 0.23) * 7, (0.85 - t) * 8);
      hero.style.setProperty(
        "--slogan",
        String(Math.max(0, Math.min(1, slogan))),
      );
      hero.style.setProperty("--fade", String(Math.max(0, 1 - t * 3.6)));
      main.style.setProperty(
        "--reveal",
        String(Math.max(0, Math.min(1, reveal))),
      );
      main.classList.toggle("inFlight", t > 0 && reveal < 1);
      hero.classList.toggle("leaving", t > 0.18);
      const x = dx * s * s + bend * arc;
      const scale = 1 + (ratio - 1) * s;
      const angle = -13 * arc - 6 * (1 - t);
      traveler.style.transform = `translate3d(${x}px,${dy * t}px,0) scale(${scale}) rotate(${angle}deg)`;
      traveler.style.visibility = t >= 1 ? "hidden" : "visible";
      target.style.visibility = t >= 1 ? "visible" : "hidden";
    };
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const reset = () => {
      target.style.visibility = "";
      traveler.style.cssText = "";
      hero.style.removeProperty("--fade");
      hero.style.removeProperty("--slogan");
      hero.classList.remove("leaving");
      main.style.removeProperty("--reveal");
      main.style.removeProperty("--menu-offset");
      main.classList.remove("inFlight");
    };
    const measure = () => {
      const a = origin.getBoundingClientRect(),
        b = target.getBoundingClientRect();
      if (!a.width || !b.width) return;
      narrow = stacked.matches;
      dx = b.x + b.width / 2 - a.x - a.width / 2;
      dy = b.y + b.height / 2 - a.y - a.height / 2;
      ratio = b.width / a.width;
      bend = narrow ? Math.min(32, a.width * 0.1) : 0;

      // A altura da capa em svh não oscila com a barra do navegador móvel.
      const cover = hero.offsetHeight;
      const height = Math.min(cover, document.documentElement.clientHeight);
      const destination = b.y + b.height / 2 + window.scrollY;
      // Em paisagem, deixe a imagem subir até o centro antes da travessia.
      start = Math.max(
        0,
        Math.min(cover - height, a.y + a.height / 2 + window.scrollY - height * 0.5),
      );
      const ideal = destination - height * (narrow ? 0.55 : 0.48);
      end = Math.max(
        start + 220,
        Math.min(cover - 88, ideal),
        destination - height * 0.72,
      );
      // O atalho do cardápio também deve concluir o pouso em telas baixas.
      main.style.setProperty("--menu-offset", Math.min(0, cover - 74 - end) + "px");
      lastProgress = -1;
      draw();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(hero);
    ro.observe(origin);
    ro.observe(target);
    ro.observe(document.body);
    measure();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      reset();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
    };
  }, [index, active, reduce]);
}
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
const fresh = (id: number): Line => ({ id, qty: 1, extra: [], note: "" });
function Stepper({ n, change }: { n: number; change: (n: number) => void }) {
  return (
    <div className="stepper">
      <button
        aria-label="Diminuir quantidade"
        disabled={n <= 1}
        onClick={() => change(n - 1)}
      >
        <Minus size={18} />
      </button>
      <strong>{n}</strong>
      <button
        aria-label="Aumentar quantidade"
        disabled={n >= 99}
        onClick={() => change(n + 1)}
      >
        <Plus size={18} />
      </button>
    </div>
  );
}

const fries = menu.filter((p) => p.group === 3 && p.name.startsWith("Batata "));
function Portions({ edit }: { edit: (id: number) => void }) {
  return (
    <section id="porcoes" className="category" aria-labelledby="portions-title">
      <h3 id="portions-title">Porções</h3>
      <div className="specials">
        <button
          className="steak"
          onClick={() => edit(picanha.id)}
          aria-label={picanha.name + ", " + currency(picanha.price)}
        >
          <img src="/picanha.webp" loading="lazy" alt="" />
          <span className="hand">A famosa da Villa</span>
          <strong>
            Picanha
            <br />
            <em>na chapa</em>
          </strong>
          <span className="steakAction">
            Quero essa <Plus size={20} />
          </span>
          <span className="askPrice">{currency(picanha.price)}</span>
        </button>
        <div className="fries">
          <h4>
            Batatas <span className="hand">pra dividir</span>
          </h4>
          {fries.map((p) => (
            <button
              className="item"
              key={p.id}
              onClick={() => edit(p.id)}
              aria-label={p.name + ", " + currency(p.price)}
            >
              <span className="photo">
                <Picture p={p} />
              </span>
              <span className="itemText">
                <strong>{p.name.replace(/^Batata (com )?/, "")}</strong>
                <b>{currency(p.price)}</b>
              </span>
              <Plus size={20} />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Page() {
  const [index, setIndex] = useState(0),
    [group, setGroup] = useState(0),
    [query, setQuery] = useState(""),
    [nav, setNav] = useState(false),
    [down, setDown] = useState(false);
  const [cart, setCart] = useState<Line[]>([]),
    [loaded, setLoaded] = useState(false),
    [panel, setPanel] = useState<"edit" | "bag" | null>(null),
    [draft, setDraft] = useState<Line>(fresh(0)),
    [editing, setEditing] = useState(-1);
  const dialog = useRef<HTMLDialogElement>(null),
    startX = useRef(0),
    startY = useRef(0);
  const current = features[index],
    scene = scenes[index],
    product = menu[draft.id];
  const terms = normalize(query.trim());
  const matches = menu.filter((p) =>
    terms
      ? normalize([p.name, details(p), groups[p.group]].join(" ")).includes(
          terms,
        )
      : !group || p.group === group,
  );
  const count = cart.reduce((a, i) => a + i.qty, 0),
    missing = cart.some((l) => amount(l) === null);
  useLanding(index, group === 0 && !terms);
  useEffect(() => {
    try {
      const list = JSON.parse(localStorage.getItem("villa-sacola-1") || "[]");
      if (
        Array.isArray(list) &&
        list.every(
          (l) =>
            l &&
            Number.isInteger(l.id) &&
            menu[l.id] &&
            Number.isInteger(l.qty) &&
            l.qty >= 1 &&
            l.qty <= 99 &&
            Array.isArray(l.extra) &&
            l.extra.every((e: number) => Number.isInteger(e) && extras[e]) &&
            typeof l.note === "string",
        )
      )
        setCart(list);
    } catch {}
    setLoaded(true);
    const update = () => {
      setDown(scrollY > 32);
      setNav(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const root = document.documentElement;
    let styleEl = document.getElementById(
      "villa-scroll-theme",
    ) as HTMLStyleElement | null;
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "villa-scroll-theme";
      document.head.appendChild(styleEl);
    }
    let lastColor = "";
    const syncScrollColor = () => {
      const mid = window.innerHeight * 0.45;
      const kids = document.getElementById("kids")?.getBoundingClientRect();
      const villa = document.getElementById("villa")?.getBoundingClientRect();
      let color = scene.bg;
      if (kids && kids.top <= mid && kids.bottom >= mid) color = "#9b7ef8";
      else if (villa && villa.top <= mid && villa.bottom >= mid)
        color = "#ffb517";
      if (color === lastColor) return;
      lastColor = color;
      root.style.setProperty("--scroll-accent", color);
      styleEl!.textContent = `html::-webkit-scrollbar-thumb,dialog::-webkit-scrollbar-thumb{background:${color}!important}html::-webkit-scrollbar-thumb:hover,dialog::-webkit-scrollbar-thumb:hover{background:#19140e!important}@supports not selector(::-webkit-scrollbar){html,dialog{scrollbar-color:${color} #f4e6ca!important}}`;
    };
    syncScrollColor();
    window.addEventListener("scroll", syncScrollColor, { passive: true });
    return () => window.removeEventListener("scroll", syncScrollColor);
  }, [scene.bg]);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem("villa-sacola-1", JSON.stringify(cart));
      } catch {}
  }, [loaded, cart]);
  useEffect(() => {
    if (panel) {
      const el = dialog.current!;
      if (!el.open) el.showModal();
      document.body.style.overflow = "hidden";
      el.scrollTop = 0;
    } else {
      dialog.current?.close();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [panel]);
  const edit = (id: number, i = -1) => {
    setEditing(i);
    setDraft(i < 0 ? fresh(id) : cart[i]);
    setPanel("edit");
  };
  const save = () => {
    const line = { ...draft, note: draft.note.trim() };
    if (editing !== -1) setCart(cart.map((l, i) => (i === editing ? line : l)));
    else setCart([...cart, line]);
    setPanel("bag");
  };
  const change = (dir: number) =>
    setIndex((i) => (i + dir + features.length) % features.length);
  const scrollMenu = () => {
    setPanel(null);
    setNav(false);
    setQuery("");
    setGroup(0);
    document.getElementById("cardapio")?.scrollIntoView();
  };
  const close = () =>
    setPanel(panel === "edit" && editing !== -1 ? "bag" : null);
  const theme = { "--bg": scene.bg, "--light": scene.light } as CSSProperties;

  const showPortions = !terms && (group === 0 || group === 3);
  const list = (
    group === 0 && !terms ? matches.filter((p) => p !== features[0]) : matches
  ).filter((p) => !showPortions || (p !== picanha && !fries.includes(p)));
  const extraTotal = draft.extra.reduce(
    (total, id) => total + extras[id][1],
    0,
  );

  return (
    <MotionConfig reducedMotion="user">
      <Intro />
      <header
        style={theme}
        className={(down ? "compact " : "") + (nav ? "opened" : "")}
      >
        <div className="shell flex items-center justify-between">
          <Logo />
          <nav id="nav" onClick={() => setNav(false)}>
            <a href="#inicio">Início</a>
            <a
              href="#cardapio"
              onClick={() => {
                setGroup(0);
                setQuery("");
              }}
            >
              Cardápio
            </a>
            {[
              ["porcoes", "Porções"],
              ["sobremesas", "Sobremesas"],
            ].map(([anchor, label]) => (
              <a
                key={anchor}
                href={"#" + anchor}
                onClick={(event) => {
                  if (terms || group) {
                    event.preventDefault();
                    setGroup(0);
                    setQuery("");
                    requestAnimationFrame(() => {
                      document.getElementById(anchor)?.scrollIntoView();
                    });
                  }
                }}
              >
                {label}
              </a>
            ))}
            <a href="#villa">A Villa</a>
            <a href="#kids">Espaço Kids</a>
            <a href="#avaliacoes">Avaliações</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              className="bag pill"
              onClick={() => {
                setPanel("bag");
                setNav(false);
              }}
            >
              <ShoppingBag size={20} />
              <span>Sacola</span>
              <b aria-live="polite">{count}</b>
            </button>
            <button
              aria-label="Menu de navegação"
              aria-expanded={nav}
              aria-controls="nav"
              className="mobileNav"
              onClick={() => setNav(!nav)}
            >
              {nav ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="inicio" style={theme}>
        <section
          className={"stage flavor" + index}
          aria-label="Destaques"
          onTouchStart={(e) => {
            startX.current = e.touches[0].clientX;
            startY.current = e.touches[0].clientY;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - startX.current;
            if (
              Math.abs(dx) > 60 &&
              Math.abs(dx) >
                Math.abs(e.changedTouches[0].clientY - startY.current)
            )
              change(dx > 0 ? -1 : 1);
          }}
          onPointerMove={(e) => {
            if (e.pointerType === "mouse") {
              e.currentTarget.style.setProperty(
                "--x",
                (e.clientX / innerWidth - 0.5) * 22 + "px",
              );
              e.currentTarget.style.setProperty(
                "--y",
                (e.clientY / innerHeight - 0.5) * 20 + "px",
              );
            }
          }}
        >
          <div className="sceneWrap">
            <div className="sceneText" key={index}>
              <div className="eyebrow">
                <span />
                HAMBÚRGUER • PORÇÕES • SOBREMESAS
                <span />
              </div>
              <h1 aria-label={current.name}>{scene.title}</h1>
              <div className="floaters" aria-hidden="true">
                {scene.things.map((v, i) => (
                  <div key={i} className={"float piece" + i}>
                    <img src={"/f-" + v + ".webp"} alt="" />
                  </div>
                ))}
              </div>
              <div className="annotation">
                {scene.note}
                <svg
                  viewBox="0 0 110 66"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M105 4Q91 56 8 51M24 34L5 51L27 62" />
                </svg>
              </div>
              <svg
                className="doodle"
                viewBox="0 0 70 70"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              >
                <path d="M61 32L54 5M41 43L18 19M31 59L4 55" />
              </svg>
            </div>
            <div className="campaign" aria-hidden="true">
              {scene.slogan[0]} <em>{scene.slogan[1]}</em>
            </div>
            <div className="shadow" />
            <div className="anchor">
              <div className="traveler">
                <AnimatePresence initial={false}>
                  <motion.div
                    className="fly"
                    key={index}
                    initial={{ opacity: 0, x: 90, rotate: 9 }}
                    animate={{ opacity: 1, x: 0, rotate: 0 }}
                    exit={{ opacity: 0, x: -95, rotate: -10 }}
                    transition={{ duration: 0.42, ease: [0.22, 0.7, 0.16, 1] }}
                  >
                    <img
                      data-inteiro=""
                      src={"/" + current.photo + ".webp"}
                      fetchPriority="high"
                      alt={current.name}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <div className="switch shell">
              <button aria-label="Destaque anterior" onClick={() => change(-1)}>
                <ChevronLeft />
              </button>
              <button aria-label="Próximo destaque" onClick={() => change(1)}>
                <ChevronRight />
              </button>
            </div>
            <div className="bottom shell">
              <div className="info" key={current.id} aria-live="polite">
                <strong>
                  {current.group === 5 ? (
                    <IceCreamBowl size={23} />
                  ) : current.name === "Villa Kids" ? (
                    <Sparkles size={21} />
                  ) : (
                    <Flame size={21} fill="currentColor" />
                  )}
                  {scene.tag}
                </strong>
                <p>{current.desc}</p>
              </div>
              <div className="action">
                <button className="pill order" onClick={() => edit(current.id)}>
                  <ShoppingBag size={21} />
                  {scene.action} <b>{currency(current.price)}</b>
                </button>
              </div>
              <div className="thumbs">
                {features.map((p, position) => (
                  <button
                    key={p.id}
                    aria-label={"Mostrar " + p.name}
                    aria-pressed={index === position}
                    onClick={() => setIndex(position)}
                  >
                    <Picture p={p} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="cardapio">
          <div className="shell">
            <h2 className="menuHead">
              Cardápio<span>.</span>
            </h2>
            <MenuTools
              query={query}
              group={group}
              onSearch={setQuery}
              onCategory={(i) => {
                setGroup(i);
                setQuery("");
              }}
            />
            {!terms && !group && (
              <div className="highlights">
                {features.map((p, position) => (
                  <button
                    key={p.id}
                    onClick={() => edit(p.id)}
                    className={
                      "card c" +
                      position +
                      (position === index ? " chosen" : "")
                    }
                  >
                    <div className="landing" data-parada={position}>
                      <Picture p={p} />
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    <div className="price">
                      {currency(p.price)}
                      <Plus />
                    </div>
                  </button>
                ))}
              </div>
            )}
            {terms && (
              <p role="status" className="mt-8">
                {list.length
                  ? list.length + " resultado" + (list.length === 1 ? "" : "s")
                  : "Nenhum item encontrado. Experimente outro nome ou ingrediente."}
              </p>
            )}
            {showPortions && <Portions edit={edit} />}
            {(showPortions ? [3, 1, 2, 4, 5] : [1, 2, 3, 4, 5]).map((id) => {
              const g = groups[id];
              const items = list.filter((p) => p.group === id);
              return items.length ? (
                <div
                  className={
                    showPortions && id === 3
                      ? "category otherPortions"
                      : "category"
                  }
                  id={id === 5 ? "sobremesas" : undefined}
                  key={g + group}
                >
                  {!(showPortions && id === 3) && <h3>{g}</h3>}
                  <div className="items">
                    {items.map((p) => (
                      <button
                        className={
                          "item" +
                          (p.photo === "casquinha" || p.photo === "copo"
                            ? " sundae"
                            : "")
                        }
                        onClick={() => edit(p.id)}
                        key={p.id}
                      >
                        <span className="photo">
                          <Picture p={p} />
                        </span>
                        <span className="itemText">
                          <strong>{p.name}</strong>
                          <span>{p.desc}</span>
                          <b>{currency(p.price)}</b>
                        </span>
                        <Plus size={21} />
                      </button>
                    ))}
                  </div>
                </div>
              ) : null;
            })}
          </div>
        </section>
        <section id="villa">
          <div className="shell about">
            <Tour />
            <div>
              <div className="hand">Montalvânia, MG</div>
              <h2>A Villa</h2>
              <p>
                A Villa nasceu como hamburgueria aqui em Montalvânia. Com o
                tempo, quem sentava às nossas mesas foi dando ideias pra
                cozinha. O cardápio cresceu e a picanha na chapa virou uma das
                favoritas da casa. Pra dividir, tem batata simples, com cheddar
                e bacon ou com carne seca e cream cheese.
              </p>
              <a href={maps} target="_blank" rel="noreferrer">
                <MapPin />
                Rua Galileu, 260 · Centro
              </a>
              <div className="hours">
                <Clock3 />
                Quinta a domingo · 19h às 23h
              </div>
              <a className="pill" href={maps} target="_blank" rel="noreferrer">
                Ver no Google Maps
              </a>
            </div>
          </div>
        </section>
        <Kids />
        <Reviews />
        <footer id="contato">
          <div className="shell">
            <div className="contact">
              <a href="#inicio">
                <img
                  src="/vb.webp"
                  width="84"
                  height="84"
                  alt="Villa Burguer"
                />
              </a>
              <a href={wa} target="_blank" rel="noreferrer">
                <MessageCircle /> (38) 99987-9259
              </a>
              <a href={insta} target="_blank" rel="noreferrer">
                <Instagram /> @_villa.burguer
              </a>
              <a href="#cardapio">Ver cardápio</a>
            </div>
            <div className="legal">Villa Burguer · Montalvânia, MG</div>
          </div>
          <div className="creditBar">
            <div className="shell">
              <a
                className="creditLink"
                href="https://www.instagram.com/montal.techstudio/"
                target="_blank"
                rel="noreferrer"
              >
                <span>Desenvolvido por</span>
                <img src="/montal.png" alt="" height="16" />
                <strong>Montal Technology Studio</strong>
                <span className="creditHandle">
                  <Instagram size={13} />
                  @montal.techstudio
                </span>
              </a>
            </div>
          </div>
        </footer>
        <noscript>
          <p className="fallback">
            Para pedir, fale com a Villa pelo <a href={wa}>WhatsApp</a>.
          </p>
        </noscript>
        <dialog
          aria-label={panel === "edit" ? product.name : "Sua sacola"}
          ref={dialog}
          onCancel={(e) => {
            e.preventDefault();
            close();
          }}
          onClick={(e) => {
            if (e.target === dialog.current) close();
          }}
        >
          {panel && (
            <div className="sheet" key={panel}>
              <div className="sheetHeader">
                <h2>{panel === "edit" ? product.name : "Sua sacola"}</h2>
                <button onClick={close} aria-label="Fechar">
                  <X />
                </button>
              </div>
              {panel === "edit" ? (
                <>
                  <div className="sheetInfo">
                    <span className="photo">
                      <Picture p={product} />
                    </span>
                    <div>
                      <p>
                        {details(product) ||
                          "A Villa confirma o preço e a disponibilidade pelo WhatsApp."}
                      </p>
                      <strong>{currency(product.price)}</strong>
                    </div>
                  </div>
                  {product.group < 3 && (
                    <details open>
                      <summary>
                        <span>Adicionais</span>
                        {draft.extra.length > 0 ? (
                          <>
                            <b>{draft.extra.length}</b>
                            <small aria-live="polite">
                              + {currency(extraTotal)} / un.
                            </small>
                          </>
                        ) : (
                          <small>Opcional</small>
                        )}
                        <ChevronDown size={22} />
                      </summary>
                      <div className="options">
                        {extras.map(([name, v], i) => (
                          <label
                            key={i}
                            className={
                              draft.extra.includes(i) ? "selected" : ""
                            }
                          >
                            <input
                              type="checkbox"
                              checked={draft.extra.includes(i)}
                              onChange={(e) =>
                                setDraft({
                                  ...draft,
                                  extra: e.target.checked
                                    ? [...draft.extra, i]
                                    : draft.extra.filter((x) => x !== i),
                                })
                              }
                            />
                            <span className="tick" aria-hidden="true">
                              <Plus size={16} strokeWidth={2.5} />
                              <Check size={17} strokeWidth={3.4} />
                            </span>
                            <span>{name}</span>
                            <span className="cost">+ {currency(v)}</span>
                          </label>
                        ))}
                      </div>
                    </details>
                  )}
                  <label className="note">
                    Observações
                    <textarea
                      placeholder={
                        product.group < 3
                          ? "Ex. Molho à parte"
                          : "Alguma preferência?"
                      }
                      value={draft.note}
                      maxLength={220}
                      onChange={(e) =>
                        setDraft({ ...draft, note: e.target.value })
                      }
                    />
                  </label>
                  <div className="controls">
                    <Stepper
                      n={draft.qty}
                      change={(qty) => setDraft({ ...draft, qty })}
                    />
                    <button className="pill" onClick={save}>
                      {editing >= 0 ? "Salvar" : "Adicionar"}
                      {amount(draft) !== null
                        ? " · " + currency(amount(draft))
                        : ""}
                    </button>
                  </div>
                </>
              ) : !cart.length ? (
                <div className="empty">
                  <ShoppingBag size={58} />
                  <h3>Sua sacola está vazia</h3>
                  <button className="pill" onClick={scrollMenu}>
                    Ver cardápio
                  </button>
                </div>
              ) : (
                <>
                  <div className="bagItems">
                    {cart.map((l, i) => (
                      <div className="line" key={i}>
                        <div className="flex justify-between gap-3">
                          <strong>{menu[l.id].name}</strong>
                          <b>{currency(amount(l))}</b>
                        </div>
                        {l.extra.length > 0 && (
                          <p>+ {l.extra.map((e) => extras[e][0]).join(", ")}</p>
                        )}
                        {l.note && <p>{l.note}</p>}
                        <div className="row">
                          <Stepper
                            n={l.qty}
                            change={(qty) =>
                              setCart(
                                cart.map((k, j) =>
                                  i === j ? { ...l, qty } : k,
                                ),
                              )
                            }
                          />
                          <button onClick={() => edit(l.id, i)}>
                            <Pencil size={16} /> Editar
                          </button>
                          <button
                            aria-label={"Remover " + menu[l.id].name}
                            onClick={() =>
                              setCart(cart.filter((_, j) => j !== i))
                            }
                          >
                            <Trash2 size={19} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="more" onClick={scrollMenu}>
                    <Plus size={18} />
                    Escolher mais itens
                  </button>
                  <div className="check">
                    {sum(cart) > 0 && (
                      <div className="flex justify-between gap-2 font-bold text-lg">
                        <span>
                          {missing ? "Subtotal com preço" : "Subtotal"}
                        </span>
                        {currency(sum(cart))}
                      </div>
                    )}
                    <p>
                      {missing ? "Itens em consulta ficam fora da soma. " : ""}
                      Confirme disponibilidade, entrega ou retirada e valor
                      final com a Villa.
                    </p>
                    <a
                      className="pill"
                      href={wa + "?text=" + encodeURIComponent(order(cart))}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={21} />
                      Continuar no WhatsApp
                    </a>
                  </div>
                </>
              )}
            </div>
          )}
        </dialog>
      </main>
    </MotionConfig>
  );
}
