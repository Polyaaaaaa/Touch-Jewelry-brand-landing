import { useState } from "react";
import { ArrowRight, Menu, Search, ShoppingBag, X } from "lucide-react";
import heroImage from "../assets/touch-silver-hero.png";

const pieces = [
  { name: "Серьги «Слияние»", price: "8 900 ₽", kind: "hoops", tone: "sand" },
  { name: "Колье «Тишина»", price: "11 400 ₽", kind: "pearl", tone: "cream" },
  { name: "Кольцо «Касание»", price: "7 600 ₽", kind: "ring", tone: "rose" },
  { name: "Серьги «Шёпот»", price: "6 400 ₽", kind: "hoops", tone: "cream" },
  { name: "Колье «Взгляд»", price: "12 800 ₽", kind: "pearl", tone: "rose" },
  { name: "Кольцо «Мгновение»", price: "8 200 ₽", kind: "ring", tone: "sand" },
  { name: "Серьги «Тепло»", price: "7 100 ₽", kind: "hoops", tone: "rose" },
  { name: "Колье «Пауза»", price: "10 500 ₽", kind: "pearl", tone: "sand" },
  { name: "Кольцо «Дыхание»", price: "6 900 ₽", kind: "ring", tone: "cream" },
  { name: "Серьги «Здесь»", price: "9 800 ₽", kind: "hoops", tone: "sand" },
];

const featured = pieces.slice(0, 3);

function ProductGrid({
  items,
  onAdd,
}: {
  items: typeof pieces;
  onAdd: () => void;
}) {
  return (
    <div className="product-grid">
      {items.map((piece, index) => (
        <article className="product-card" key={piece.name}>
          <div className={`product-art ${piece.tone}`}>
            <span className="product-number">{String(index + 1).padStart(2, "0")}</span>
            <div className={`jewel jewel-${piece.kind}`} aria-hidden="true">
              {piece.kind === "pearl" && <span />}
            </div>
            <button onClick={onAdd}>добавить в корзину</button>
          </div>
          <div className="product-meta">
            <h3>{piece.name}</h3>
            <p>{piece.price}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showCatalog, setShowCatalog] = useState(false);

  const scrollTo = (id: string) => {
    setShowCatalog(false);
    setMenuOpen(false);
    window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const openCatalog = () => {
    setShowCatalog(true);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const subscribe = (event: React.FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <main>
      <div className="announcement">
        <span>Бесплатная доставка по России от 15 000 ₽</span>
        <button onClick={() => scrollTo("newsletter")}>стать ближе</button>
      </div>

      <header className="nav-shell">
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Menu size={20} strokeWidth={1.5} />
        </button>
        <button className="wordmark" onClick={() => scrollTo("top")} aria-label="Touch home">
          &nbsp;&nbsp;TOUCH
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo("new")}>новые поставки</button>
          <button onClick={openCatalog}>украшения</button>
          <button onClick={() => scrollTo("story")}>наша история</button>
        </nav>
        <div className="nav-actions">
          <button className="icon-button search-button" aria-label="Search">
            <Search size={19} strokeWidth={1.5} />
          </button>
          <button className="bag-button" onClick={() => scrollTo("collection")} aria-label={`Shopping bag with ${cartCount} items`}>
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span> корзина({cartCount})</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer">
          <div className="drawer-header">
            <span className="wordmark">TOUCH</span>
            <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu">
              <X size={22} strokeWidth={1.4} />
            </button>
          </div>
          <nav>
            <button onClick={() => scrollTo("new")}>новые поступления</button>
            <button onClick={openCatalog}>украшения</button>
            <button onClick={() => scrollTo("story")}>наша история</button>
          </nav>
          <p>silver jewellery · для тех, кто чувствует</p>
        </div>
      )}

      {showCatalog ? (
        <section className="collection" id="collection">
          <div className="section-heading">
            <div>
              <p className="eyebrow">коллекция · 10 украшений</p>
              <h2>Вся коллекция</h2>
            </div>
            <button className="text-link" onClick={() => scrollTo("top")}>
              на главную <ArrowRight size={17} strokeWidth={1.4} />
            </button>
          </div>
          <ProductGrid items={pieces} onAdd={() => setCartCount((count) => count + 1)} />
        </section>
      ) : (
      <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">2026</p>
          <h1>
            Касание,
            <br />
            <em>которое остаётся.</em>
          </h1>
          <p className="hero-description">
            Touch — для тех, кто чувствует. Кто любит моменты слияния: взглядов, чувств, тел, душ.
          </p>
          <button className="text-link" onClick={openCatalog}>
            исследовать коллекцию <ArrowRight size={17} strokeWidth={1.4} />
          </button>
        </div>
        <div className="hero-visual">
          <img src={heroImage} alt="Серебряное кольцо и жемчужное колье на камне и шёлке" />
          <span className="image-note">01 — прикосновение</span>
        </div>
        <p className="hero-side-note">Touch · silver jewellery</p>
      </section>

      <section className="manifesto" id="story">
        <p className="section-index">01 / философия Touch</p>
        <p className="manifesto-copy">
          Touch — это касание. <em>Тактильное, эмоциональное, душевное.</em> Украшения как медитация через форму —
          про момент здесь и сейчас, про бережное прикосновение к себе.
        </p>
      </section>

      <section className="collection" id="collection">
        <div className="section-heading" id="new">
          <div>
            <p className="eyebrow">новые поступления</p>
            <h2>Форма, которую чувствуешь</h2>
          </div>
          <button className="text-link" onClick={openCatalog}>
            смотреть все украшения <ArrowRight size={17} strokeWidth={1.4} />
          </button>
        </div>

        <ProductGrid items={featured} onAdd={() => setCartCount((count) => count + 1)} />
      </section>
      </>
      )}

      {!showCatalog && (
      <section className="atelier">
        <div className="atelier-image">
          <img src={heroImage} alt="" aria-hidden="true" />
        </div>
        <div className="atelier-copy">
          <p className="eyebrow">пространство тишины</p>
          <h2>Когда шум<br />уходит.</h2>
          <p>
            Становится слышен внутренний голос. Серебро принимает форму чувства — мягкую, живую, настоящую.
          </p>
          <button className="text-link" onClick={() => scrollTo("story")}>
            наша история <ArrowRight size={17} strokeWidth={1.4} />
          </button>
        </div>
      </section>
      )}

      <footer id="newsletter">
        <div className="footer-intro">
          <p className="eyebrow">письмо от Touch</p>
          <h2>Останемся ближе.</h2>
          <p>Новые формы, тихие истории и немного красоты в ваших письмах.</p>
          {subscribed ? (
            <p className="success-message">Вы стали частью Touch. Скоро напишем.</p>
          ) : (
            <form onSubmit={subscribe}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                required
                placeholder="Ваш email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button type="submit" aria-label="Subscribe">
                <ArrowRight size={20} strokeWidth={1.3} />
              </button>
            </form>
          )}
        </div>
        <div className="footer-bottom">
          <span className="wordmark">TOUCH</span>
          <div>
            <a href="#collection">Instagram</a>
            <a href="#story">уход за серебром</a>
            <a href="#top">контакты</a>
          </div>
          <p>© 2026 Touch silver jewellery</p>
        </div>
      </footer>
    </main>
  );
}
