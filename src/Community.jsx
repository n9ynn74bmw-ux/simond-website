
import './Community.css'
import { useState } from 'react'

function Community() {
  const [activeTab, setActiveTab] = useState('register')
  const [rating, setRating] = useState(0)

  const reviews = [
    {
      name: 'Thomas M.',
      activity: 'Alpinisme',
      rating: 5,
      text: "Une marque qui accompagne vraiment les passionnés de montagne. Du matériel fiable et une belle histoire."
    },
    {
      name: 'Camille R.',
      activity: 'Escalade',
      rating: 5,
      text: "J'aime beaucoup l'univers SIMOND. Une identité forte et des équipements adaptés à mes aventures."
    },
    {
      name: 'Lucas D.',
      activity: 'Trekking',
      rating: 4,
      text: "Une belle expérience en montagne. Hâte de découvrir les prochaines collections."
    }
  ]

  return (
    <main className="community-page">

      {/* HERO */}
      <section className="community-hero">
        <div className="community-hero-overlay"></div>

        <div className="community-hero-content">
          <p className="eyebrow">SIMOND COMMUNITY · CHAMONIX</p>
          <h1>
            ONE COMMUNITY.
            <br />
            <span>INFINITE</span> ADVENTURES.
          </h1>
          <p>
            Partagez votre passion, racontez vos aventures
            et rejoignez celles et ceux qui vivent la montagne.
          </p>
          <a href="#join" className="community-hero-button">
            REJOINDRE LA COMMUNAUTÉ ↓
          </a>
        </div>

        <div className="community-hero-bottom">
          <span>SHARE YOUR STORY</span>
          <span>BUILT FOR THE VERTICAL</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="community-intro">
        <p className="eyebrow">MORE THAN A BRAND</p>
        <h2>
          THE MOUNTAIN
          <br />
          BRINGS US <span>TOGETHER.</span>
        </h2>
        <p>
          Derrière chaque sommet, chaque voie et chaque sentier,
          il y a une histoire. La communauté SIMOND rassemble
          celles et ceux qui partagent le même terrain de jeu.
        </p>
      </section>

      {/* INSCRIPTION */}
      <section className="community-join" id="join">
        <div className="community-join-info">
          <p className="eyebrow">BECOME A MEMBER</p>
          <h2>
            YOUR NEXT
            <br />
            ADVENTURE
            <br />
            <span>STARTS HERE.</span>
          </h2>
          <p>
            Rejoignez notre communauté et partagez
            votre passion pour la montagne.
          </p>
          <span className="community-note">
            ESPACE DE DÉMONSTRATION · INSCRIPTION FICTIVE
          </span>
        </div>

        <div className="community-form-card">
          <div className="community-tabs">
            <button
              className={activeTab === 'register' ? 'active' : ''}
              onClick={() => setActiveTab('register')}
            >
              INSCRIPTION
            </button>
            <button
              className={activeTab === 'login' ? 'active' : ''}
              onClick={() => setActiveTab('login')}
            >
              CONNEXION
            </button>
          </div>

          <form onSubmit={(e) => {
            e.preventDefault()
            alert('Merci ! Ceci est une démonstration fictive SIMOND. Aucune donnée n’a été enregistrée.')
          }}>
            {activeTab === 'register' && (
              <>
                <label>PRÉNOM</label>
                <input type="text" placeholder="Votre prénom" required />

                <label>NOM</label>
                <input type="text" placeholder="Votre nom" required />
              </>
            )}

            <label>ADRESSE E-MAIL</label>
            <input type="email" placeholder="exemple@email.com" required />

            <label>MOT DE PASSE</label>
            <input type="password" placeholder="Votre mot de passe" required />

            <button type="submit" className="community-submit">
              {activeTab === 'register' ? 'CRÉER MON COMPTE ↗' : 'ME CONNECTER ↗'}
            </button>
          </form>

          <p className="community-form-disclaimer">
            Démonstration fictive : aucune information n'est transmise ni sauvegardée.
          </p>
        </div>
      </section>

      {/* AVIS */}
      <section className="community-reviews">
        <div className="community-reviews-heading">
          <div>
            <p className="eyebrow">THE COMMUNITY SPEAKS</p>
            <h2>SHARED <span>EXPERIENCES.</span></h2>
          </div>
          <p>LES AVIS DE NOTRE COMMUNAUTÉ</p>
        </div>

        <div className="community-reviews-grid">
          {reviews.map((review, index) => (
            <article className="community-review-card" key={index}>
              <div className="community-stars">
                {'★'.repeat(review.rating)}
                <span>{'★'.repeat(5 - review.rating)}</span>
              </div>
              <p className="community-review-text">"{review.text}"</p>
              <div className="community-review-author">
                <strong>{review.name}</strong>
                <span>{review.activity}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOTATION */}
      <section className="community-rating">
        <div>
          <p className="eyebrow">YOUR VOICE MATTERS</p>
          <h2>RATE YOUR <span>EXPERIENCE.</span></h2>
          <p>Partagez votre avis sur l'univers SIMOND.</p>
        </div>

        <form
          className="community-rating-form"
          onSubmit={(e) => {
            e.preventDefault()
            alert('Merci pour votre avis ! Ceci est une démonstration fictive. Votre note ne sera pas enregistrée.')
          }}
        >
          <label>VOTRE NOTE</label>
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                className={star <= rating ? 'selected' : ''}
                onClick={() => setRating(star)}
              >
                ★
              </button>
            ))}
          </div>

          <label>VOTRE COMMENTAIRE</label>
          <textarea
            placeholder="Racontez-nous votre expérience..."
            required
          />

          <button type="submit" className="community-submit" disabled={rating === 0}>
            ENVOYER MON AVIS ↗
          </button>
        </form>
      </section>

    </main>
  )
}

export default Community
