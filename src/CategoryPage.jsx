
import './CategoryPage.css'
function CategoryPage({ title, subtitle, description, heroImage, products = [] }) {
  return (
    <main className="category-page">

      {/* BANNIÈRE PRINCIPALE */}
      <section
        className="category-hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="category-hero-overlay"></div>

        <div className="category-hero-content">
          <p className="eyebrow">{subtitle}</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>

      {/* NAVIGATION CATÉGORIES */}
      <section className="category-navigation">
        <p className="eyebrow">EXPLORE THE COLLECTION</p>

        <div className="category-navigation-links">
          <a href="#collection">TOUTE LA COLLECTION</a>
          <a href="#collection">NOUVEAUTÉS</a>
          <a href="#collection">LES ESSENTIELS</a>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="category-collection" id="collection">
        <div className="category-heading">
          <div>
            <p className="eyebrow">SIMOND SELECTION</p>
            <h2>EXPLORE OUR GEAR.</h2>
          </div>

          <span>{products.length} PRODUITS</span>
        </div>

        <div className="category-products">
          {products.map((product, index) => (
            <article className="category-product-card" key={index}>
              <div className="category-product-image">
                <img src={product.image} alt={product.name} />
              </div>

              <p className="product-category">{product.category}</p>
              <h3>{product.name}</h3>
              <p className="product-price">{product.price}</p>
            </article>
          ))}
        </div>
      </section>

    </main>
  )
}

export default CategoryPage
