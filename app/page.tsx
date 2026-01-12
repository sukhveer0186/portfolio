
function ProjectCard({
  title,
  desc,
  url,
}: {
  title: string;
  desc?: string;
  url?: string;
}) {
  return (
    <div className="project-card fade-in">
      <h3>{title}</h3>
      <p>{desc}</p>
      {url && (
        <a href={url} target="_blank">
          Visit Website →
        </a>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="container fade-in">

      {/* HEADER */}
      <section className="header slide-down">
        <div className="profile">
          <h1>Sukhveer Kaur</h1>
          <p className="title">Shopify Developer</p>
        </div>

        <div className="contact">
  <p>
    📞 <a href="tel:7743038233">7743038233</a>
  </p>

  <p>
    ✉️ <a href="mailto:sukhveer179017@gmail.com">
      sukhveer179017@gmail.com
    </a>
  </p>

  <p>📍 Mohali, Punjab</p>
</div>

      </section>

      {/* ABOUT */}
      <section className="card">
        <h2>About Me</h2>
        <p>
          I am a professional Shopify and Web Developer with strong experience
          in Shopify theme customization, app integration, and performance
          optimization. I focus on scalable and business-driven solutions.
        </p>
      </section>

      {/* SKILLS */}
      <section className="card">
        <h2>Skills</h2>
        <div className="skills">
          <span>Shopify</span>
          <span>Liquid</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>jQuery</span>
          <span>PHP</span>
          <span>React.js</span>
          <span>Theme & App Dev</span>
        </div>
      </section>

      {/* PROJECTS */}
    {/* PROJECTS */}
<section className="card">
  <h2>Projects</h2>

  <div className="projects">

    {/* MAIN PROJECTS */}
    <ProjectCard
      title="NoMatch – Shoe Store"
      desc="Home, product, collection pages with custom pair-build functionality, metafields and add-on products without apps."
      url="https://www.nomatch.us/"
    />

    <ProjectCard
      title="Football Depot"
      desc="Variant functionality, product & collection metafields, add-on products without apps."
      url="https://footballdepot.ca/"
    />

    <ProjectCard
      title="Sarah Anne McCracken"
      desc="Jewellery store – designed email templates and product pages."
      url="https://sarahannemccracken.com/"
    />

    <ProjectCard
      title="Urbanica – Furniture Store"
      desc="Custom product & collection templates, bundles, add-ons, review apps."
    />

    <ProjectCard
      title="AlphaWear"
      desc="Payment gateways (PayPal, Stripe), chat app, reviews, collections, speed optimization."
      url="https://alphawearapparel.com.au/"
    />

    <ProjectCard
      title="Automax 4x4"
      desc="Custom variant logic beyond Shopify limits, PayPal integration."
      url="https://automax-4x4.myshopify.com/"
    />

    <ProjectCard
      title="Cigtrus (B2B Store)"
      desc="Nicotine-free inhaler store with B2B commerce functionality."
      url="https://www.cigtrus.com/"
    />

    <ProjectCard
      title="Kivema"
      desc="Healthcare store – homepage, product, collections, policy pages."
      url="https://www.kivemaltd.com/"
    />

    <ProjectCard
      title="New Lots Furniture"
      desc="Furniture store – homepage, product & collection pages."
      url="https://newlotsfurniture.com/"
    />

    <ProjectCard
      title="Metavo"
      desc="Metabolism booster store – full store setup & speed optimization."
      url="https://www.metavo.com/"
    />

    <ProjectCard
      title="TopRank"
      desc="Clothing store – homepage, product, collections, policy pages."
      url="https://top-rank-shop.myshopify.com/"
    />

    {/* MULTIPLE STORES */}
    <ProjectCard
  title="Props Wholesale"
  url="https://propswholesale.com/"
/>

<ProjectCard
  title="Aussie Chiller"
  url="https://www.aussiechiller.com/"
/>

<ProjectCard
  title="ES-ES"
  url="https://es-es.dk/"
/>

<ProjectCard
  title="Topricin"
  url="https://www.topricin.com/"
/>

<ProjectCard
  title="Vandre Brand"
  url="https://vandrebrand.com/"
/>

<ProjectCard
  title="Braxley Bands"
  url="https://braxleybands.com/"
/>

    {/* KYNTIX APPS */}
    <ProjectCard
      title="Kyntix – Shopify Apps"
      desc="DesignX Lab (quote page), Chat App, Bucket App (reviews, bundles, BOGO, volume), Wholesale App."
      url="https://designx-lab.com/pages/get-quote"
    />

    {/* KYNTIX STORES */}
    <ProjectCard
      title="Kyntix – Shopify Stores"
      desc="Floradistro, Essential Climbing, Techable, EarCandy."
    />

  </div>
</section>
{/* PERSONAL INFORMATION */}
<section className="card">
  <h2>Personal Information</h2>
  <ul className="info-list">
    <li><strong>Name:</strong> Sukhveer Kaur</li>
    <li><strong>Father’s Name:</strong> Tarlochan Singh</li>
    <li><strong>Gender:</strong> Female</li>
    <li><strong>Date of Birth:</strong> 28 November 1997</li>
    <li><strong>Location:</strong> Gharuan, SAS Nagar (Mohali), Punjab</li>
  </ul>
</section>

{/* STRENGTHS */}
<section className="card">
  <h2>Strengths</h2>
  <div className="skills">
    <span>Punctuality</span>
    <span>Honesty</span>
    <span>Hardworking</span>
    <span>Quick Learner</span>
    <span>Problem Solving</span>
  </div>
</section>


      {/* FOOTER */}
      <footer className="fade-in">
        <p><strong>SUKHVEER KAUR</strong></p>
      </footer>

    </main>
  );
}

