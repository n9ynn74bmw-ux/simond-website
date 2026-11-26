
import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Header() {
  const location = useLocation()
  const [sportsOpen, setSportsOpen] = useState(false)
  const [productsOpen, setProductsOpen] = useState(false)
  const [explorerOpen, setExplorerOpen] = useState(false)

  const closeMenus = () => {
    setSportsOpen(false)
    setProductsOpen(false)
    setExplorerOpen(false)
  }

  return (
    <header className="header" onMouseLeave={closeMenus}>

      <Link to="/" className="logo">
        <img src="/simond-logo.png" alt="Logo SIMOND" />
      </Link>

      <nav className="navigation">
                {location.pathname !== '/' && (
          <Link to="/" className="home-link" onClick={closeMenus}>
            ACCUEIL
          </Link>
        )}

        {/* MENU PRODUITS */}
        <div
          className="products-menu"
          onMouseEnter={() => {
            setProductsOpen(true)
            setSportsOpen(false)
            setExplorerOpen(false)
          }}
        >
          <button
            className="products-trigger"
            onClick={() => {
              setProductsOpen(!productsOpen)
              setSportsOpen(false)
              setExplorerOpen(false)
            }}
          >
            PRODUITS
          </button>

          {productsOpen && (
            <div className="products-dropdown">
              <a href="/homme">HOMME</a>
              <a href="/femme">FEMME</a>
              <a href="/equipement">ÉQUIPEMENT</a>
            </div>
          )}
        </div>

        {/* MENU SPORTS */}
        <div
          className="sports-menu"
          onMouseEnter={() => {
            setSportsOpen(true)
            setProductsOpen(false)
            setExplorerOpen(false)
          }}
        >
          <button
            className="sports-trigger"
            onClick={() => {
              setSportsOpen(!sportsOpen)
              setProductsOpen(false)
              setExplorerOpen(false)
            }}
          >
            SPORTS
          </button>

{sportsOpen && (
  <div className="sports-dropdown">
    <a href="/sports#escalade">ESCALADE</a>
    <a href="/sports#alpinisme">ALPINISME</a>
    <a href="/sports#trekking">TREKKING</a>
    <a href="/sports#ski-randonnee">SKI DE RANDONNÉE</a>
    <a href="/sports#canyoning">CANYONING</a>
    <a href="/sports#via-ferrata">VIA FERRATA</a>
  </div>
)}
        </div>

        {/* MENU EXPLORER */}
        <div
          className="explorer-menu"
          onMouseEnter={() => {
            setExplorerOpen(true)
            setProductsOpen(false)
            setSportsOpen(false)
          }}
        >
          <button
            className="explorer-trigger"
            onClick={() => {
              setExplorerOpen(!explorerOpen)
              setProductsOpen(false)
              setSportsOpen(false)
            }}
          >
            EXPLORER
          </button>

          {explorerOpen && (
            <div className="explorer-dropdown">
              <a href="/histoire#histoire">HISTOIRE</a>
              <a href="/histoire#heritage">HÉRITAGE</a>
              <a href="/histoire#savoir-faire">SAVOIR-FAIRE</a>
              <a href="/histoire#vision">VISION</a>
            </div>
          )}
        </div>

      </nav>

      <div className="header-actions">
        <button className="language">FR / EN</button>
        <a href="/espace-client" className="account">
          MON ESPACE ↗
        </a>
      </div>

    </header>
  )
}

export default Header
