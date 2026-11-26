
import './Explorer.css'

function Explorer() {
  return (
    <main className="explorer-page">

      {/* HISTOIRE */}
      <section className="explorer-hero" id="histoire">
        <div className="explorer-hero-content">
          <p className="eyebrow">SIMOND · DEPUIS 1860</p>
          <h1>
            MORE THAN<br />
            A HISTORY<span>.</span>
          </h1>
          <p>
            Des premières aventures à Chamonix à une nouvelle vision
            de la montagne, découvrez l'histoire de notre marque.
          </p>
        </div>
      </section>


      {/* HÉRITAGE */}
      <section className="explorer-intro" id="heritage">
        <p className="eyebrow">OUR HERITAGE</p>
        <h2>
          TWO STORIES.<br />
          ONE <span>PASSION.</span>
        </h2>
        <p>
          Depuis plus de 160 ans, SIMOND accompagne les passionnés
          de montagne. Au fil du temps, les pratiques évoluent,
          mais l'expertise, la transmission et la passion restent
          au cœur de notre histoire.
        </p>

        <div className="heritage-images">
          <img src="/heritage-alpinisme.png" alt="Alpinisme au XIXe siècle" />
          <img src="/heritage-chamonix.png" alt="Vue ancienne de Chamonix" />
        </div>
      </section>

      {/* CHRONOLOGIE */}
      <section className="explorer-timeline">

        <article className="timeline-item">
          <div className="timeline-year">1860</div>
          <div className="timeline-content">
            <p className="eyebrow">THE BEGINNING</p>
            <h2>Born in Chamonix.</h2>
            <p>
              L'histoire de SIMOND commence à Chamonix, au pied
              du massif du Mont-Blanc. La marque développe un
              savoir-faire dédié à l'escalade et à l'alpinisme.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <div className="timeline-year">2008</div>
          <div className="timeline-content">
            <p className="eyebrow">A NEW CHAPTER</p>
            <h2>Joining Decathlon.</h2>
            <p>
              SIMOND rejoint le groupe Decathlon. La marque poursuit
              son développement tout en conservant son identité
              alpine et son expertise technique.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <div className="timeline-year">2016</div>
          <div className="timeline-content">
            <p className="eyebrow">A NEW ADVENTURE</p>
            <h2>The Forclaz spirit.</h2>
            <p>
              FORCLAZ se développe autour du trekking et du bivouac,
              avec une équipe et un savoir-faire dédiés aux aventures
              en pleine nature.
            </p>
          </div>
        </article>

        <article className="timeline-item">
          <div className="timeline-year">2025</div>
          <div className="timeline-content">
            <p className="eyebrow">LOOKING AHEAD</p>
            <h2>One shared mountain.</h2>
            <p>
              L'offre trekking et ski de randonnée de FORCLAZ
              s'intègre à SIMOND. Les équipes, leur expérience
              et leur savoir-faire continuent d'enrichir l'univers
              de la marque.
            </p>
          </div>
        </article>

        <div className="timeline-images">
  <img src="/chronologie-escalade.png" alt="Escalade en montagne" />
  <img src="/chronologie-expedition.png" alt="Expédition en haute montagne" />
</div>


      </section>


      {/* SAVOIR-FAIRE */}
      <section className="explorer-intro" id="savoir-faire">
        <p className="eyebrow">OUR EXPERTISE</p>
        <h2>
          DESIGNED FOR<br />
          THE <span>MOUNTAIN.</span>
        </h2>
        <p>
          Chaque équipement répond aux exigences de la montagne.
          De la conception aux tests, SIMOND place la technicité,
          la fiabilité et l'expérience des pratiquants au cœur
          de son savoir-faire.
        </p>

        <div className="expertise-images">
          <img
            src="/savoir-faire-materiel.png"
            alt="Équipement technique SIMOND"
          />
          <img
            src="/savoir-faire-technique.png"
            alt="Expertise technique SIMOND"
          />
        </div>
      </section>


      {/* VISION */}
      <section className="explorer-conclusion" id="vision">
        <p className="eyebrow">THE STORY CONTINUES</p>
        <h2>
          THE MOUNTAIN<br />
          IS OUR <span>FUTURE.</span>
        </h2>
        <p>
          Un héritage qui nous inspire. De nouvelles aventures
          à construire ensemble.
        </p>

        <div className="vision-images">
          <img
            src="/vision-paysage-alpin.png"
            alt="Paysage alpin"
          />
          <img
            src="/vision-mont-blanc.png"
            alt="Le massif du Mont-Blanc"
          />
        </div>

        <a href="/">RETOURNER À L'ACCUEIL ↗</a>
      </section>

    </main>
  )
}

export default Explorer
