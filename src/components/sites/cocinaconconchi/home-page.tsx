/* eslint-disable @next/next/no-img-element -- source markup is reproduced 1:1; next/image would change it */
import Link from "next/link";
import { CONTACT_EMAIL, CONTACT_SUBJECT, YOUTUBE_URL, CHECKOUT_URL, PRICE, asset, mailto } from "@/lib/config";
import { BuyButton, CheckIcon } from "./buy-button";
import { RealPagesCarousel, RecipeSpread, ReviewsCarousel } from "./carousels";
import { BOOK_TITLE, chapters, dishes, faqs, gifts, numbers, recipeOrder, steps } from "./content";
import { LightboxProvider } from "./lightbox";
import { OfferPopup } from "./offer-popup";
import { StickyBuyBar } from "./sticky-buy-bar";
import { VideoMessage } from "./video-message";

const FINE_PRINT = "359-page PDF ebook · One-time payment";

function Hero() {
  return (
    <header className="hero book">
      <div className="w">
        <div>
          <div className="kick">{BOOK_TITLE}</div>
          <h1 className="two">
            The recipes you grew up with. <em>So they turn out just like your mother’s.</em>
          </h1>
          <p className="lead">
            A hundred recipes from Castilian home cooking, from the Sunday stew to torrijas, each with <strong>its photo, its quantities and step-by-step instructions</strong>. And if something doesn’t turn out, <strong>it tells you why and how to fix it</strong>.
          </p>
          <div className="buyrow">
            <BuyButton />
            <p className="pfine">{FINE_PRINT}</p>
          </div>
          <ul className="ticks">
            <li>
              <CheckIcon />
              Instant download
            </li>
            <li>
              <CheckIcon />
              Read it on your phone
            </li>
            <li>
              <CheckIcon />
              Secure payment
            </li>
          </ul>
        </div>
        <div className="cover">
          <div className="stack">
            <img className="pg" src={asset("page-047-eb6b9e6c.jpg")} alt="" />
            <img className="cv" src={asset("portada.jpg")} alt={BOOK_TITLE} fetchPriority="high" decoding="async" />
            <i className="xrib" aria-hidden="true"></i>
            <div className="seal" aria-hidden="true">
              <b>331</b>
              <span>
                cooking
                <br />
                tips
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
        <p className="kick">From her kitchen</p>
        <h2>
          A message from <em>Conchi to you</em>
        </h2>
        <p className="sub2">Hear why she decided to write her recipes down.</p>
        <VideoMessage />
        <div className="again">
          <h3>
            Get <em>Grandma Conchi’s Recipe Book</em> today
          </h3>
          <div className="hintw">
            <span className="hint" aria-hidden="true">
              <em>Click here!</em>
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
        <p className="kick">What every recipe looks like</p>
        <h2>
          Open any recipe <em>and start cooking</em>
        </h2>
        <p className="sub2">
          Every recipe follows the same order, so <strong>you never get lost</strong>.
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
        <p className="kick">What you’ll cook</p>
        <h2 id="recetas">
          From Monday’s lentils <em>to Sunday’s stew.</em>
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
                <em>Page</em>
                <b>{c.page}</b>
              </div>
            </li>
          ))}
        </ol>
        <div className="mtotal">
          <span>The whole book</span>
          <b>100 recipes · 359 pages</b>
        </div>
        <div className="paycard">
          <p className="pk">One-time payment</p>
          <div className="pr">
            <s>{PRICE.old}</s>
            <b>{PRICE.now}</b>
          </div>
          <a className="pbtn paybtn" href={CHECKOUT_URL}>
            I want all the recipes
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
        <p className="kick">Inside</p>
        <h2>
          Real pages <em>from the book.</em>
        </h2>
        <p className="sub2">This is exactly what you download.</p>
        <p className="swh">Swipe →</p>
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
        <p className="kick">Included with your recipe book</p>
        <h2 id="regalos">
          And as a gift, <em>three books to help you save in the kitchen</em>
        </h2>
        <p className="sub2">They come with the recipe book, also as PDFs.</p>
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
        <p className="kick">Reviews</p>
        <h2>
          What <em>our readers say</em>
        </h2>
        <p className="sub2">Real reviews our readers have sent us.</p>
        <p className="swh">Swipe →</p>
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
          <p className="kick">Easy and instant</p>
          <h2>
            How do I get <em>my book?</em>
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
              <b>Important</b>
              <p>
                Grandma Conchi’s Recipe Book is a PDF ebook: you won’t receive a paper book in the post. Your purchase includes five files: the recipe book, the kitchen cheat sheet and the three gifts (the money-saving guide, the 4-week menu and the seasonal calendar).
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
        <p className="kick">Before you buy</p>
        <h2 style={{ marginBottom: 24 }}>
          Frequently asked <em>questions</em>
        </h2>
        {faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
        <p className="ask">
          Have another question?
          <br />
          Write to me and I’ll get back to you:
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
          Bring <em>the dishes you grew up with</em> back to the table
        </h2>
        <p className="final-line">Conchi wrote it all down. All you have to do is cook.</p>
        <BuyButton />
        <p className="final-small">PDF ebook · Instant download · Secure payment</p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer>
      <div className="w">
        <Link className="sf-name" href="/">
          Cocina con Conchi
        </Link>
        <div className="sf-social">
          <a className="sf-yt" href={YOUTUBE_URL} target="_blank" rel="noopener" aria-label="Cocina con Conchi on YouTube">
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
          <a href="#preguntas">Questions</a>
          <Link href="/refund">Refunds</Link>
          <Link href="/terms">Terms of sale</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/legal">Legal notice</Link>
        </nav>
        <p className="nm">© 2026 Cocina con Conchi</p>
        <p className="sm">For general information only: not a substitute for a doctor’s advice or food safety regulations.</p>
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
