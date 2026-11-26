
import './Sports.css'

const sports = [
  {
    id: 'trekking',
    number: '01',
    name: 'TREKKING',
    subtitle: 'L’HÉRITAGE DE LA MARCHE',
    description:
      'Depuis les sentiers alpins jusqu’aux grandes traversées, le trekking incarne les origines de notre aventure. Une pratique accessible, tournée vers la découverte et la liberté.',
    image: '/sport-trekking.png',
    tag: 'L’HÉRITAGE FORCLAZ',
  },
  {
    id: 'escalade',
    number: '02',
    name: 'ESCALADE',
    subtitle: 'AU PLUS PRÈS DU VERTICAL',
    description:
      'Grimper, progresser et repousser ses limites. L’escalade représente le cœur de l’expertise historique de SIMOND.',
    image: '/sport-escalade.png',
    tag: 'EXPERTISE SIMOND',
  },
  {
    id: 'alpinisme',
    number: '03',
    name: 'ALPINISME',
    subtitle: 'L’ESPRIT DES SOMMETS',
    description:
      'Affronter les environnements de haute montagne exige engagement, maîtrise technique et confiance dans son équipement.',
    image: '/sport-alpinisme.png',
    tag: 'EXPERTISE SIMOND',
  },
  {
    id: 'ski-randonnee',
    number: '04',
    name: 'SKI DE RANDONNÉE',
    subtitle: 'EXPLORER L’HIVER',
    description:
      'Prendre de la hauteur, tracer sa propre voie et découvrir la montagne autrement. Un nouvel univers de pratique à explorer.',
    image: '/sport-ski.png',
    tag: 'UN UNIVERS ÉLARGI',
  },
  {
    id: 'via-ferrata',
    number: '05',
    name: 'VIA FERRATA',
    subtitle: 'PRENDRE DE LA HAUTEUR',
    description:
      'Entre randonnée et escalade, la via ferrata ouvre les itinéraires verticaux à de nouvelles expériences en montagne.',
    image: '/sport-via-ferrata.png',
    tag: 'DE NOUVEAUX HORIZONS',
  },
  {
    id: 'canyoning',
    number: '06',
    name: 'CANYONING',
    subtitle: 'SUIVRE LE COURANT',
    description:
      'Descendre les torrents, franchir les cascades et explorer des paysages façonnés par l’eau : une autre façon de vivre l’aventure.',
    image: '/sport-canyoning.png',
    tag: 'DE NOUVEAUX HORIZONS',
  },
]

function Sports() {
  return (
    <main className="sports-page">

      <section className="sports-hero">
        <div className="sports-hero-content">
          <p className="eyebrow">SIMOND · BEYOND THE VERTICAL</p>
          <h1>
            EVERY TERRAIN.
            <br />
            EVERY <span>ADVENTURE.</span>
          </h1>
          <p>
            De l’héritage de la randonnée aux pratiques verticales,
            découvrez un univers de montagne qui s’élargit.
          </p>
        </div>

        <div className="sports-hero-bottom">
          <span>MORE THAN A SPORT</span>
          <span>BUILT FOR THE MOUNTAIN</span>
        </div>
      </section>

      <section className="sports-intro">
        <p className="eyebrow">OUR PLAYGROUND</p>
        <h2>
          ONE MOUNTAIN.
          <br />
          <span>MANY WAYS</span> TO EXPLORE.
        </h2>
        <p>
          L’évolution de Forclaz vers SIMOND ouvre un nouvel
          horizon : celui d’un univers de pratiques plus large,
          destiné à accompagner davantage de passionnés
          dans leurs aventures en montagne.
        </p>
      </section>

      <section className="sports-list">
        <div className="sports-section-heading">
          <p className="eyebrow">DISCOVER OUR UNIVERSE</p>
          <span>06 DISCIPLINES</span>
        </div>

        <div className="sports-grid">
          {sports.map((sport) => (
            <article
              className="sport-card"
              id={sport.id}
              key={sport.id}
            >
              <div className="sport-card-image">
                <img src={sport.image} alt={sport.name} />
                <span className="sport-number">{sport.number}</span>
              </div>

              <div className="sport-card-content">
                <p className="sport-tag">{sport.tag}</p>
                <h3>{sport.name}</h3>
                <h4>{sport.subtitle}</h4>
                <p className="sport-description">
                  {sport.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

    </main>
  )
}

export default Sports
