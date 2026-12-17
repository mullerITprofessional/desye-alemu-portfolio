const publications = [
  { year: "2026", title: "Tella (Ethiopian traditional beer): brewing, microbiology, nutrition, health implications, byproducts, and challenges", journal: "Cogent Food & Agriculture", doi: "10.1080/23311932.2026.2631822", topic: "Traditional fermentation" },
  { year: "2026", title: "Phytochemical Composition, Health Benefits, Functional Properties, and Food Applications of Pumpkin Seeds", journal: "Food Science & Nutrition", doi: "10.1002/fsn3.71868", topic: "Food functionality" },
  { year: "2025", title: "Biorefinery and Valorization Strategies for Sugarcane Bagasse: Integrating Food, Health, Economic, and Industrial Applications", journal: "Food Science & Nutrition", doi: "10.1002/fsn3.71262", topic: "Food by-product valorization" },
  { year: "2025", title: "Comprehensive review of Ethiopian Porridge (Genfo), including cultural relevance, consumption behavior, traditional processing, and physicochemical and microbial properties", journal: "Discover Food", doi: "10.1007/s44187-025-00593-2", topic: "Traditional foods" },
  { year: "2025", title: "Cactus-Based Biopolymers: A Review on Sustainable Innovations in Edible Packaging, UV Protection, Antioxidant Films, and Industrial Applications", journal: "Food Science & Nutrition", doi: "10.1002/fsn3.71163", topic: "Sustainable packaging" },
  { year: "2025", title: "Anchote (Coccinia abyssinica): a tuber crop with enhanced potential for innovative food products and sustainable packaging", journal: "Cogent Food & Agriculture", doi: "10.1080/23311932.2025.2544952", topic: "Indigenous crops" },
  { year: "2025", title: "Impact of ripening stages and drying techniques on the physicochemical and sensory attributes of apple mango chips", journal: "Journal of Food Science", doi: "10.1111/1750-3841.17585", topic: "Food processing" },
  { year: "2025", title: "Influence of selected organic acid concentration on the quality and shelf life of teff injera", journal: "Discover Food", doi: "10.1007/s44187-025-00299-5", topic: "Food quality & shelf life" },
  { year: "2025", title: "Review on Nutritional Properties, Health Benefits, Food Industry Applications, Post-Harvest Management, and Potential Risks of Hagenia abyssinica (African Redwood)", journal: "Applied Food Research", doi: "10.1016/j.afres.2025.101012", topic: "Post-harvest & nutrition" },
  { year: "2025", title: "Optimization of blending ratios of germinated cowpea and extrusion parameters on physical, functional, mineral, and anti-nutritional content of Ethiopian emmer wheat-based snack food", journal: "Journal of Agriculture and Food Research", doi: "10.1016/j.jafr.2024.101586", topic: "Product development" },
  { year: "2025", title: "Nanopesticides for Effective Management of Pest Infections in Agriculture", journal: "Nanotechnology in Agriculture (Book Chapter)", doi: "10.1007/978-3-031-97544-8_3", topic: "Agricultural technology" },
  { year: "2024", title: "Review on psyllium husk: nutritional, functional, health benefits, food industry applications, waste treatment, and potential negative effects", journal: "CyTA – Journal of Food", doi: "10.1080/19476337.2024.2409174", topic: "Food ingredients" },
  { year: "2024", title: "Optimization of malted cowpea compositions and extrusion parameters for best quality Ethiopian emmer wheat-based snack food", journal: "Discover Food", doi: "10.1007/s44187-024-00150-3", topic: "Product development" },
  { year: "2024", title: "Optimization of germinated cowpea flour ratios and extrusion conditions on the nutritional composition and sensory quality of Ethiopian emmer wheat-based extruded porridge", journal: "Applied Food Research", doi: "10.1016/j.afres.2024.100442", topic: "Nutrition & processing" },
  { year: "2024", title: "Review on the application, health usage, and negative effects of molasses", journal: "CyTA – Journal of Food", doi: "10.1080/19476337.2024.2321984", topic: "Food applications" },
];

const focus = [
  ["01", "Food science & technology", "Food composition, nutritional properties, functional ingredients and food applications."],
  ["02", "Food processing & product development", "Extrusion, formulation, sensory quality and the development of value-added foods."],
  ["03", "Post-harvest quality & preservation", "Shelf-life improvement, drying techniques, storage and quality attributes."],
  ["04", "Traditional & indigenous foods", "Research on Ethiopian foods, ingredients, processing practices and food systems."],
  ["05", "Sustainable food systems", "Food by-product valorization, biopolymers and sustainable packaging applications."],
  ["06", "Research & academic practice", "Literature review, scientific writing, peer review, teaching and student learning."],
];

const skills = ["Food science and technology", "Food processing and product development", "Post-harvest technology", "Food quality and shelf-life research", "Nutritional and functional properties", "Literature review and evidence synthesis", "Scientific writing and manuscript preparation", "Research analysis and reporting", "Teaching and academic facilitation", "Training and communication", "Data analysis fundamentals", "Microsoft Word, Excel and PowerPoint"];

function Arrow() { return <span aria-hidden="true">↗</span>; }

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">DA</span><span>DESYE ALEMU<span className="brand-dot">.</span></span></a>
        <div className="nav-links"><a href="#about">About</a><a href="#research">Research</a><a href="#publications">Publications</a><a href="#experience">Experience</a></div>
        <a className="nav-contact" href="mailto:desyealemu13@gmail.com">Get in touch <Arrow /></a>
      </nav>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> ACADEMIC · RESEARCHER · LECTURER</div>
          <h1>Desye Alemu<br/><em>Teferi.</em></h1>
          <p className="hero-lead">Exploring food science to improve nutrition, quality and the future of food.</p>
          <p className="hero-desc">Food Technology researcher and university lecturer focused on food processing, post-harvest quality, nutritional properties and the value of Ethiopia’s food resources.</p>
          <div className="hero-actions"><a className="btn btn-dark" href="#publications">Explore research <span>↓</span></a><a className="text-link" href="mailto:desyealemu13@gmail.com">Contact me <Arrow /></a></div>
          <div className="hero-meta"><span>INJIBARA, ETHIOPIA</span><span className="meta-line" /><span>FOOD SCIENCE & TECHNOLOGY</span></div>
        </div>
        <div className="hero-art portrait-stage" aria-label="Portrait placeholder for Desye Alemu Teferi; photograph will be added later">
          <div className="art-grid" />
          <div className="portrait-orbit portrait-orbit-one" />
          <div className="portrait-orbit portrait-orbit-two" />
          <div className="portrait-frame">
            <div className="portrait-glow" />
            <div className="portrait-silhouette" aria-hidden="true"><span className="silhouette-head" /><span className="silhouette-body" /></div>
            <div className="portrait-initials">DA</div>
            <div className="portrait-note"><span className="portrait-dot" /> PORTRAIT PHOTO WILL BE ADDED HERE</div>
          </div>
          <div className="portrait-caption"><span>DESYE ALEMU TEFERI</span><span>FOOD TECHNOLOGY · RESEARCH</span></div>
          <div className="art-stamp">DA</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span>↓</span><span>01 — 04</span></div>
      </section>

      <section className="ticker" aria-label="Research themes"><div className="ticker-track"><div className="ticker-group"><span>FOOD TECHNOLOGY</span><b>✳</b><span>POST-HARVEST SCIENCE</span><b>✳</b><span>NUTRITION</span><b>✳</b><span>RESEARCH & INNOVATION</span><b>✳</b><span>FOOD QUALITY</span><b>✳</b></div><div className="ticker-group" aria-hidden="true"><span>FOOD TECHNOLOGY</span><b>✳</b><span>POST-HARVEST SCIENCE</span><b>✳</b><span>NUTRITION</span><b>✳</b><span>RESEARCH & INNOVATION</span><b>✳</b><span>FOOD QUALITY</span><b>✳</b></div></div></section>

      <section className="section wrap about" id="about">
        <div className="section-label"><span>01</span> / ABOUT</div>
        <div className="about-grid"><div><h2>Curiosity, research<br/>and <em>better food.</em></h2></div><div className="about-text"><p className="large-copy">I am a Food Technology academic whose work brings together scientific research, teaching and the study of food systems.</p><p>My research explores the nutritional and functional properties of food materials, processing and product development, post-harvest management, food quality and the potential of indigenous Ethiopian resources. I also contribute to academic publishing through manuscript peer review.</p><p>Alongside research, I value clear teaching, thoughtful collaboration and sharing knowledge that can support students and the wider food-science community.</p><a className="text-link" href="mailto:desyealemu13@gmail.com">Let’s connect <Arrow /></a></div></div>
        <div className="stats"><div><strong>15</strong><span>RESEARCH PUBLICATIONS LISTED</span></div><div><strong>10+</strong><span>MANUSCRIPTS PEER-REVIEWED</span></div><div><strong>MSc</strong><span>FOOD TECHNOLOGY · 2022</span></div><div><strong>2</strong><span>UNIVERSITY TEACHING ROLES</span></div></div>
      </section>

      <section className="research-band" id="research"><div className="wrap research-inner"><div className="section-label light"><span>02</span> / RESEARCH INTERESTS</div><div className="research-heading"><h2>Questions that<br/><em>shape my work.</em></h2><p>Research interests spanning food composition, processing, preservation and sustainable applications.</p></div><div className="focus-grid">{focus.map(([n,t,d])=><article className="focus-card" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><i>↗</i></article>)}</div></div></section>

      <section className="section wrap publications" id="publications">
        <div className="section-label"><span>03</span> / SELECTED SCHOLARLY WORK</div>
        <div className="pub-heading"><div><h2>Research &<br/><em>publications.</em></h2><p>Peer-reviewed articles and a book chapter across food science, nutrition, processing and sustainable applications.</p></div><div className="pub-count"><strong>15</strong><span>PUBLICATIONS<br/>2024 — 2026</span></div></div>
        <div className="pub-list">{publications.map((p,i)=><a className="pub-item" key={p.doi} href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer" aria-label={`Read publication: ${p.title}`}><div className="pub-index">{String(i+1).padStart(2,"0")}</div><div className="pub-main"><div className="pub-meta"><span>{p.year}</span><span>{p.topic}</span></div><h3>{p.title}</h3><p>{p.journal}</p></div><span className="doi-link" aria-hidden="true">READ PAPER <Arrow /></span></a>)}</div>
        <p className="pub-note">Publication details and DOI links are provided for direct access to the original scholarly records.</p>
      </section>

      <section className="experience" id="experience"><div className="wrap experience-inner"><div className="section-label light"><span>04</span> / EXPERIENCE & EDUCATION</div><div className="experience-grid"><div><h2>Teaching the<br/><em>next question.</em></h2><p className="exp-intro">Committed to building understanding through structured teaching, research and academic engagement.</p></div><div className="timeline"><article><span className="timeline-date">2023 — PRESENT</span><h3>Lecturer</h3><p className="institution">Injibara University · Ethiopia</p><ul><li>Prepare course materials, handouts and assignments.</li><li>Deliver lectures to undergraduate students.</li><li>Facilitate and moderate classroom discussions.</li></ul></article><article><span className="timeline-date">TWO YEARS</span><h3>University Lecturer</h3><p className="institution">Debre Berhan University · Ethiopia</p><p>University teaching experience. Employment dates and detailed responsibilities to be confirmed.</p></article><article><span className="timeline-date">FEB — JUN 2018</span><h3>Elementary School Teacher</h3><p className="institution">Mela, Raya Kobo · North Wollo, Ethiopia</p><ul><li>Prepared lesson plans and supported student learning.</li><li>Collaborated with teachers and parents to assist struggling students.</li></ul></article></div></div>
        <div className="education-grid"><div><span className="timeline-date">2022</span><h3>MSc · Food Technology</h3><p>Bahir Dar University</p></div><div><span className="timeline-date">2017</span><h3>BSc · Food Science and Post-harvest Technology</h3><p>Mekelle University</p></div></div>
      </div></section>

      <section className="section wrap capabilities"><div className="section-label"><span>05</span> / SKILLS & DEVELOPMENT</div><div className="cap-grid"><h2>A broad toolkit<br/>for <em>meaningful work.</em></h2><div className="skill-list">{skills.map((s,i)=><span key={s}><b>{String(i+1).padStart(2,"0")}</b>{s}</span>)}</div></div><div className="training"><h3>Professional development</h3><div className="training-grid"><p><b>2025</b> Higher Diploma Program (HDP)</p><p><b>2024</b> Udacity Nanodegree — Data Analysis Fundamentals</p><p><b>2023</b> WHO Global School on Refugee and Migrant Health</p><p><b>2022</b> Prevention of Childhood Overweight and Obesity</p><p><b>2016–2017</b> Abergelle International Livestock Development Plc.</p></div></div></section>

      <section className="contact"><div className="wrap contact-inner"><div className="section-label light"><span>06</span> / GET IN TOUCH</div><h2>Let’s make room<br/>for <em>good ideas.</em></h2><p>For academic collaboration, research discussion, teaching and professional opportunities, feel free to get in touch.</p><a className="contact-email" href="mailto:desyealemu13@gmail.com">desyealemu13@gmail.com <Arrow /></a><div className="contact-details"><span>INJIBARA, ETHIOPIA</span><a href="tel:+251931626281">+251 931 626 281</a><a href="mailto:desyealemu13@gmail.com">EMAIL</a></div></div></section>

      <nav className="mobile-bottom-nav" aria-label="Mobile section navigation">
        <a href="#home"><span aria-hidden="true">⌂</span><small>Home</small></a>
        <a href="#about"><span aria-hidden="true">◉</span><small>About</small></a>
        <a href="#research"><span aria-hidden="true">✳</span><small>Research</small></a>
        <a href="#publications"><span aria-hidden="true">▤</span><small>Papers</small></a>
        <a href="#experience"><span aria-hidden="true">↗</span><small>Career</small></a>
      </nav>

      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">DA</span><span>DESYE ALEMU<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} DESYE ALEMU TEFERI</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
