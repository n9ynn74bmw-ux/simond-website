
import './App.css'
import Explorer from './Explorer.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import CategoryPage from './CategoryPage.jsx'
import Sports from './Sports.jsx'
import Community from './Community.jsx'

function HomePage() {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      threshold: 0.15
    })

    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="website">

      <Header />

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <p className="eyebrow">DEPUIS 1860 · CHAMONIX</p>

            <h1>
              LA MONTAGNE<br />
              NOUS RASSEMBLE<span>.</span>
            </h1>

            <p className="hero-description">
              Un héritage alpin. Une nouvelle identité.
              L'équipement pour vivre pleinement la montagne.
            </p>
          </div>

          <div className="hero-bottom">
            <span>BUILT FOR THE VERTICAL</span>
            <span>CHAMONIX · FRANCE</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro reveal" id="story">
          <div className="intro-top">
            <p className="eyebrow">OUR STORY</p>
            <span>FROM CHAMONIX TO THE WORLD</span>
          </div>

          <div className="intro-content">
            <h2>
              AN HERITAGE.
              <br />
              A NEW <span>VERTICAL.</span>
            </h2>

            <div className="intro-text">
              <p>
                Depuis 1860, SIMOND accompagne celles et ceux
                qui repoussent leurs limites en montagne.
              </p>

              <p>
                De Forclaz à SIMOND, notre histoire évolue.
                Notre expertise reste, notre regard s'ouvre
                à une nouvelle génération de passionnés.
              </p>

              <Link to="/histoire" className="intro-link">
                DÉCOUVRIR NOTRE HISTOIRE ↗
              </Link>
            </div>
          </div>

          <div className="intro-bottom">
            <span>1860 — CHAMONIX</span>
            <span>BUILT FOR THE VERTICAL</span>
          </div>
        </section>

        {/* EQUIPMENT */}
        <section className="equipment reveal" id="equipment">
          <div className="section-heading">
            <div>
              <p className="eyebrow">OUR SELECTION</p>
              <h2>READY FOR THE VERTICAL.</h2>
            </div>

            <Link to="/equipement">TOUTE LA COLLECTION ↗</Link>
          </div>

          <div className="equipment-grid">

            <article className="product-card reveal">
              <div className="product-image">
                <img className="product-main" src="/product-01.png" alt="Baudrier SIMOND" />
                <img className="product-detail" src="/product-01-detail.png" alt="Détail du baudrier SIMOND" />
              </div>
              <p className="product-category">ESCALADE</p>
              <h3>ÉQUIPEMENT D'ESCALADE</h3>
              <p className="product-price">À partir de 49,99 €</p>
            </article>

            <article className="product-card reveal">
              <div className="product-image">
                <img className="product-main" src="/product-02.png" alt="Piolet SIMOND" />
                <img className="product-detail" src="/product-02-detail.png" alt="Détail du piolet SIMOND" />
              </div>
              <p className="product-category">ALPINISME</p>
              <h3>ÉQUIPEMENT D'ALPINISME</h3>
              <p className="product-price">À partir de 79,99 €</p>
            </article>

            <article className="product-card reveal">
              <div className="product-image">
                <img className="product-main" src="/product-03.png" alt="Mousqueton SIMOND" />
                <img className="product-detail" src="/product-03-detail.png" alt="Détail du mousqueton SIMOND" />
                <img className="product-detail2" src="/product-03-detail2.png" alt="Autre détail du mousqueton SIMOND" />
              </div>
              <p className="product-category">MONTAGNE</p>
              <h3>ACCESSOIRES TECHNIQUES</h3>
              <p className="product-price">À partir de 29,99 €</p>
            </article>

          </div>
        </section>

        {/* COMMUNITY */}
        <section className="community reveal" id="community">
          <div className="community-overlay"></div>

          <div className="community-content">
            <p className="eyebrow">JOIN THE COMMUNITY</p>

            <h2>
              THE MOUNTAIN
              <br />
              IS <span>OUR</span> PLAYGROUND.
            </h2>

            <p>
              Chaque sommet a une histoire.
              Partagez la vôtre avec la communauté SIMOND.
            </p>

            <a href="/espace-client" className="community-button">
              REJOINDRE LA COMMUNAUTÉ ↗
            </a>
          </div>

          <div className="community-bottom">
            <span>SHARE YOUR EXPERIENCE</span>
            <span>SIMOND COMMUNITY</span>
          </div>
        </section>
      </main>

      <Footer />

    </div>
  )
}

function App() {
  return (
    <Routes>

      {/* ACCUEIL */}
      <Route path="/" element={<HomePage />} />

      {/* HISTOIRE */}
      <Route
        path="/histoire"
        element={
          <div className="website">
            <Header />
            <Explorer />
            <Footer />
          </div>
        }
      />

      {/* COMMUNAUTÉ */}
<Route
  path="/espace-client"
  element={
    <div className="website">
      <Header />
      <Community />
      <Footer />
    </div>
  }
/>

       {/* SPORTS */}
       <Route
         path="/sports"
         element={
           <div className="website">
             <Header />
             <Sports />
             <Footer />
          </div>
  }
/>

      {/* HOMME */}
      <Route
        path="/homme"
        element={
          <div className="website">
            <Header />
            <CategoryPage
              title="ÉQUIPEMENT HOMME"
              subtitle="SIMOND · MEN COLLECTION"
              description="Du quotidien aux aventures verticales, découvrez notre sélection d'équipements dédiés à la montagne."
              heroImage="/hero-mountain.png"
            />
            <Footer />
          </div>
        }
      />

      {/* FEMME */}
      <Route
        path="/femme"
        element={
          <div className="website">
            <Header />
            <CategoryPage
              title="ÉQUIPEMENT FEMME"
              subtitle="SIMOND · WOMEN COLLECTION"
              description="Découvrez des équipements conçus pour accompagner toutes vos aventures en montagne."
              heroImage="/hero-mountain.png"
            />
            <Footer />
          </div>
        }
      />

      {/* ÉQUIPEMENT */}
      <Route
        path="/equipement"
        element={
          <div className="website">
            <Header />
            <CategoryPage
              title="NOTRE ÉQUIPEMENT"
              subtitle="SIMOND · TECHNICAL GEAR"
              description="Escalade, alpinisme et montagne : explorez notre univers d'équipements techniques."
              heroImage="/hero-mountain.png"
            />
            <Footer />
          </div>
        }
      />

    </Routes>
  )
}

export default App
