/* eslint-disable @next/next/no-img-element -- source markup is reproduced 1:1; next/image would change it */
import Link from "next/link";
import { BRAND, CONTACT_EMAIL, CONTACT_SUBJECT, YOUTUBE_URL, CHECKOUT_URL, COVER_IMAGE, PRICE, asset, mailto } from "@/lib/config";
import { BuyButton, CheckIcon } from "./buy-button";
import { RealPagesCarousel, RecipeSpread, ReviewsCarousel } from "./carousels";
import { BOOK_TITLE, chapters, dishes, faqs, gifts, numbers, recipeOrder, steps } from "./content";
import { LightboxProvider } from "./lightbox";
import { OfferPopup } from "./offer-popup";
import { StickyBuyBar } from "./sticky-buy-bar";
import { VideoMessage } from "./video-message";

const FINE_PRINT = "Libro digital en PDF de 359 páginas · Pago único";

function Hero() {
  return (
    <header className="hero book">
      <div className="w">
        <div>
          <div className="kick">{BOOK_TITLE}</div>
          <h1 className="two">
            Las recetas de toda la vida. <em>Para que te salgan como las hacía tu madre.</em>
          </h1>
          <p className="lead">
            Cien recetas de la cocina castellana, del cocido de los domingos a las torrijas, cada una con <strong>su foto, sus cantidades y el paso a paso</strong>. Y si algo no sale, <strong>te dice por qué y cómo arreglarlo</strong>.
          </p>
          <div className="buyrow">
            <BuyButton />
            <p className="pfine">{FINE_PRINT}</p>
          </div>
          <ul className="ticks">
            <li>
              <CheckIcon />
              Descarga al instante
            </li>
            <li>
              <CheckIcon />
              Léelo en el móvil
            </li>
            <li>
              <CheckIcon />
              Pago seguro
            </li>
          </ul>
        </div>
        <div className="cover">
          <div className="stack">
            <img className="pg" src={asset("page-047-eb6b9e6c.jpg")} alt="" />
            <img className="cv" src={asset(COVER_IMAGE)} alt={BOOK_TITLE} fetchPriority="high" decoding="async" />
            <i className="xrib" aria-hidden="true"></i>
            <div className="seal" aria-hidden="true">
              <b>331</b>
              <span>
                trucos
                <br />
                de cocina
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/** Endless row of dish photos: the list twice, the track slides -50% in 80 s (64 s on a phone). */
function DishStrip() {
  return (
    <section className="strip">
      <div className="track">
        {dishes.map((d) => (
          <figure className="dish" key={d.file}>
            <img src={asset(d.file)} alt={d.name} loading="lazy" width={480} height={640} />
            <figcaption>{d.name}</figcaption>
          </figure>
        ))}
        {dishes.map((d) => (
          <figure className="dish" aria-hidden="true" key={`dup-${d.file}`}>
            <img src={asset(d.file)} alt="" loading="lazy" width={480} height={640} />
            <figcaption>{d.name}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Message() {
  return (
    <section className="alt c" id="mensaje">
      <div className="w">
        <p className="kick">Desde su cocina</p>
        <h2>
          Un mensaje de <em>Conchi para ti</em>
        </h2>
        <p className="sub2">Escucha por qué decidió poner por escrito sus recetas.</p>
        <VideoMessage />
        <div className="again">
          <h3>
            Llévate hoy <em>el recetario de la abuela Conchi</em>
          </h3>
          <div className="hintw">
            <span className="hint" aria-hidden="true">
              <em>¡Haz clic aquí!</em>
              <svg className="ha" viewBox="0 0 120 70" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 10 C 30 60, 70 66, 108 46" />
                <path d="M92 36 L110 45 L96 60" />
              </svg>
              <svg className="hm" viewBox="0 0 60 70" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 4 C 4 30, 20 50, 34 62" />
                <path d="M20 58 L35 64 L38 48" />
              </svg>
            </span>
            <BuyButton />
          </div>
        </div>
      </div>
    </section>
  );
}

function Inside() {
  return (
    <section className="c" id="por-dentro">
      <div className="w">
        <p className="kick">Así es cada receta</p>
        <h2>
          Abre cualquier receta <em>y ponte a cocinar</em>
        </h2>
        <p className="sub2">
          Todas las recetas siguen el mismo orden, para que <strong>no te pierdas nunca</strong>.
        </p>
        <div className="open sp">
          <RecipeSpread />
          <ol className="ol">
            {recipeOrder.map((item, i) => (
              <li key={i}>
                <div>{item}</div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Numbers() {
  return (
    <section className="numbers">
      <div className="w">
        <div className="num-grid">
          {numbers.map((x) => (
            <div className="num" key={x.label}>
              <b>{x.n}</b>
              <span>{x.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Chapters() {
  return (
    <section className="menu" id="las-recetas">
      <div className="w">
        <p className="kick">Lo que vas a cocinar</p>
        <h2 id="recetas">
          De las lentejas del lunes <em>al cocido del domingo.</em>
        </h2>
        <ol className="mlist">
          {chapters.map((c, i) => (
            <li key={c.title}>
              <span className="mn">{i + 1}</span>
              <div className="mt">
                <b>{c.title}</b>
                <p>{c.dishes}</p>
                <small>{c.count}</small>
              </div>
              <div className="mv">
                <em>Página</em>
                <b>{c.page}</b>
              </div>
            </li>
          ))}
        </ol>
        <div className="mtotal">
          <span>Todo el recetario</span>
          <b>100 recetas · 359 páginas</b>
        </div>
        <div className="paycard">
          <p className="pk">Pago único</p>
          <div className="pr">
            <s>{PRICE.old}</s>
            <b>{PRICE.now}</b>
          </div>
          <a className="pbtn paybtn" href={CHECKOUT_URL}>
            Quiero todas las recetas
          </a>
        </div>
      </div>
    </section>
  );
}

function RealPages() {
  return (
    <section className="c" id="paginas">
      <div className="w">
        <p className="kick">Por dentro</p>
        <h2>
          Páginas reales <em>del libro.</em>
        </h2>
        <p className="sub2">Esto es exactamente lo que descargas.</p>
        <p className="swh">Desliza →</p>
        <RealPagesCarousel />
      </div>
    </section>
  );
}

function PlusIcon() {
  return (
    <span className="gplus" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22">
        <path d="M12 4.5v15M4.5 12h15" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}

function Gifts() {
  return (
    <section className="c alt" id="los-regalos">
      <div className="w">
        <p className="kick">Incluidos con tu recetario</p>
        <h2 id="regalos">
          Y de regalo, <em>tres libros para ahorrar en la cocina</em>
        </h2>
        <p className="sub2">Te llegan junto al recetario, también en PDF.</p>
        <div className="gifts plus">
          {gifts.map((g, i) => (
            <GiftItem key={g.file} gift={g} withPlus={i > 0} />
          ))}
        </div>
        <div className="gbuy">
          <BuyButton />
          <p className="pfine">{FINE_PRINT}</p>
        </div>
      </div>
    </section>
  );
}

function GiftItem({ gift, withPlus }: { gift: (typeof gifts)[number]; withPlus: boolean }) {
  return (
    <>
      {withPlus && <PlusIcon />}
      <div className="gift">
        <img src={asset(gift.file)} alt={gift.title} loading="lazy" />
        <div>
          <b>{gift.title}</b>
          <p>{gift.text}</p>
        </div>
      </div>
    </>
  );
}

function Reviews() {
  return (
    <section className="c" id="opiniones">
      <div className="w">
        <p className="kick">Opiniones</p>
        <h2>
          Lo que dicen <em>nuestros lectores</em>
        </h2>
        <p className="sub2">Opiniones reales que nos han enviado nuestros lectores.</p>
        <p className="swh">Desliza →</p>
        <ReviewsCarousel />
      </div>
    </section>
  );
}

function HowItArrives() {
  return (
    <>
      <section className="c how">
        <div className="w">
          <p className="kick">Fácil y al momento</p>
          <h2>
            ¿Cómo recibo <em>mi libro?</em>
          </h2>
          <div className="steps">
            {steps.map((s, i) => (
              <div key={s.title}>
                <b className="no">{i + 1}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="c how-note" style={{ borderTop: 0, paddingTop: 0 }}>
        <div className="w">
          <div className="note">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 3l10 18H2z" />
              <path d="M12 10v5M12 18h.01" />
            </svg>
            <div>
              <b>Importante</b>
              <p>
                El recetario de la abuela Conchi es un libro digital en PDF: no recibirás un libro de papel por correo. Con la compra te llegan cinco archivos: el recetario, la chuleta de la cocina y los tres regalos (la guía de ahorro, el menú de 4 semanas y el calendario de temporada).
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Faq() {
  return (
    <section className="alt c" id="preguntas">
      <div className="n">
        <p className="kick">Antes de comprar</p>
        <h2 style={{ marginBottom: 24 }}>
          Preguntas <em>frecuentes</em>
        </h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p className="ask">
          ¿Tienes otra pregunta?
          <br />
          Escríbeme y te respondo:
          <br />
          <a href={mailto(CONTACT_SUBJECT)}>{CONTACT_EMAIL}</a>
        </p>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="final c fin" id="comprar">
      <div className="w">
        <img className="final-face" src={asset("cara-ebb9021c.jpg")} alt="" loading="lazy" width={118} height={118} />
        <h2>
          Vuelve a poner en la mesa <em>los platos de siempre</em>
        </h2>
        <p className="final-line">Conchi lo dejó todo apuntado. Tú solo tienes que cocinar.</p>
        <BuyButton />
        <p className="final-small">Libro digital en PDF · Descarga inmediata · Pago seguro</p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <Link className="sf-name" href="/">
          {BRAND}
        </Link>
        <div className="sf-social">
          <a className="sf-yt" href={YOUTUBE_URL} target="_blank" rel="noopener" aria-label={`${BRAND} en YouTube`}>
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path
                fill="currentColor"
                d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15V9l5.8 3-5.8 3Z"
              />
            </svg>
          </a>
        </div>
        {/* The legal pages have their own root layout, so these navigate with a full page load, as on the source. */}
        <nav className="fl">
          <a href="#preguntas">Preguntas</a>
          <Link href="/refund">Devoluciones</Link>
          <Link href="/terms">Condiciones de venta</Link>
          <Link href="/privacy">Privacidad</Link>
          <Link href="/legal">Aviso legal</Link>
        </nav>
        <p className="nm">© 2026 {BRAND}</p>
        <p className="sm">Contenido divulgativo: no sustituye el consejo de un médico ni la normativa de seguridad alimentaria.</p>
      </div>
    </footer>
  );
}

export function HomePage() {
  return (
    <LightboxProvider>
      <Hero />
      <DishStrip />
      <Message />
      <Inside />
      <Numbers />
      <Chapters />
      <RealPages />
      <Gifts />
      <Reviews />
      <HowItArrives />
      <Faq />
      <FinalCta />
      <SiteFooter />
      <StickyBuyBar />
      <OfferPopup />
    </LightboxProvider>
  );
}
