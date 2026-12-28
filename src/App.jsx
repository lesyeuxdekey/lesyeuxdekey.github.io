import { useState } from 'react';

const links = [
  ['About', '#about'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Toolbox', '#toolbox'],
  ['Beyond code', '#beyond'],
];

function ArrowIcon({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow-icon">{diagonal ? '↗' : '→'}</span>;
}

function LeafDoodle({ className = '' }) {
  return (
    <svg className={`leaf-doodle ${className}`} viewBox="0 0 116 150" fill="none" aria-hidden="true">
      <path d="M55 139C58 105 53 73 33 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M54 111C25 111 13 95 14 75C35 73 53 86 54 111Z" stroke="currentColor" strokeWidth="2" />
      <path d="M54 111C54 86 67 70 91 68C93 90 77 107 54 111Z" stroke="currentColor" strokeWidth="2" />
      <path d="M43 83C20 69 17 51 27 34C47 45 53 65 43 83Z" stroke="currentColor" strokeWidth="2" />
      <path d="M39 80L20 79M54 103L78 78M43 78L30 44" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Sparkle({ className = '' }) {
  return <svg className={`sparkle ${className}`} viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2C22 13 27 18 38 20C27 22 22 27 20 38C18 27 13 22 2 20C13 18 18 13 20 2Z" fill="currentColor" /></svg>;
}

function SectionHeading({ kicker, children, note }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2>{children}</h2>
      </div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="les yeux de key, home">
        <span className="wordmark-flower">✿</span> les yeux de key<span className="wordmark-dot">.</span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Say hello <ArrowIcon diagonal /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="status-dot" /> Junior Software Developer <span className="eyebrow-divider">/</span> Madrid, Spain</p>
        <h1>Hello, I'm <span className="name-highlight">Keylin<span className="name-star">✳</span></span><span className="period">.</span></h1>
        <p className="hero-statement">Curious by nature.<br /><em>Building with purpose.</em></p>
        <p className="hero-description">I enjoy turning ideas into thoughtful digital experiences — learning, experimenting and finding joy in the details along the way.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">Explore my work <ArrowIcon /></a>
          <a className="text-link" href="#contact">Let's connect <ArrowIcon diagonal /></a>
        </div>
        <p className="hand-note hero-note">currently growing, always learning <span>↘</span></p>
      </div>
      <div className="hero-art" aria-label="Portrait of Keylin with illustrated botanical decorations">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <div className="portrait-frame">
          <img src="/images/keylin-portrait.webp" alt="Keylin smiling, wearing a floral dress and gold jewellery" />
          <span className="portrait-label">a little hello from Madrid</span>
        </div>
        <LeafDoodle className="hero-leaf" />
        <Sparkle className="hero-sparkle" />
        <span className="floating-heart">♡</span>
        <div className="hero-sticker"><span>✿</span><small>nice to<br />meet you!</small></div>
      </div>
      <a className="scroll-cue" href="#about"><span className="scroll-line" /> Scroll to explore</a>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap about-section" id="about">
      <SectionHeading kicker="01 / A little introduction" note="A curious mind with a soft spot for well-built things.">A bit about me<span className="heading-flower">✿</span></SectionHeading>
      <div className="about-grid">
        <div className="about-lead">
          <p className="big-copy">I'm a developer in progress, an enthusiastic problem-solver and a firm believer that <em>curiosity is a pretty good compass.</em></p>
          <LeafDoodle className="about-leaf" />
        </div>
        <div className="about-body">
          <p>I'm currently studying Multiplatform App Development (DAM) in Madrid, building a solid foundation in software development and exploring how technology can solve practical problems.</p>
          <p>I'm especially drawn to backend development, databases and the logic behind applications. I like understanding how things work, asking questions and making small improvements that add up.</p>
          <p>My path also includes hands-on web development experience, independent learning and plenty of curiosity about what comes next.</p>
          <div className="about-facts">
            <div><span className="fact-number">01</span><span>Stay curious</span></div>
            <div><span className="fact-number">02</span><span>Build with care</span></div>
            <div><span className="fact-number">03</span><span>Keep growing</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="section-wrap">
        <SectionHeading kicker="02 / The path so far" note="Every experience is another way to learn something new.">Experience & learning</SectionHeading>
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-marker">✳</div>
            <div className="timeline-meta"><span>Professional experience</span><span>Madrid, Spain</span></div>
            <div className="timeline-content">
              <h3>Web Development Intern</h3>
              <p className="company-name">Iconstudio Madrid</p>
              <p>Worked on building and maintaining websites, adapting layouts, implementing features and fixing issues across WordPress projects.</p>
              <div className="tag-list"><span>HTML & CSS</span><span>JavaScript</span><span>PHP</span><span>WordPress</span><span>Elementor</span><span>Trello</span></div>
              <p className="timeline-footnote">A mix of independent tasks, teamwork and practical problem-solving.</p>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-marker">✿</div>
            <div className="timeline-meta"><span>Education</span><span>Currently studying</span></div>
            <div className="timeline-content">
              <h3>Multiplatform App Development (DAM)</h3>
              <p className="company-name">Vocational training · Madrid</p>
              <p>Developing foundations in programming, software design, databases and application development while building projects to put concepts into practice.</p>
              <div className="tag-list"><span>Java</span><span>Databases</span><span>Application development</span><span>Software fundamentals</span></div>
            </div>
          </article>
          <article className="timeline-item">
            <div className="timeline-marker">↗</div>
            <div className="timeline-meta"><span>Ongoing practice</span><span>Since 2023</span></div>
            <div className="timeline-content">
              <h3>Independent technical learning</h3>
              <p>Complementing formal studies with structured courses, technical exercises and personal projects — with a focus on understanding concepts rather than simply collecting tools.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ProjectPreview() {
  return (
    <div className="project-preview" aria-label="Illustrative preview of the Cerca Madrid resource finder interface">
      <div className="preview-window-bar"><span /><span /><span /><small>cerca madrid / preview</small></div>
      <div className="preview-content">
        <div className="preview-topline"><strong>Find support nearby</strong><span>⌖ Madrid</span></div>
        <div className="preview-subtitle">What are you looking for today?</div>
        <div className="preview-chips"><span>Food</span><span>Shelter</span><span>Showers</span><span>Clothing</span></div>
        <div className="preview-result"><span className="preview-icon">♡</span><span><b>Community kitchen</b><small>Opening hours · sample entry</small></span><i>↗</i></div>
        <div className="preview-result"><span className="preview-icon preview-icon-olive">⌂</span><span><b>Support centre</b><small>Next opening · sample entry</small></span><i>↗</i></div>
        <div className="preview-disclaimer">Illustrative interface · fictional demo data</div>
      </div>
      <Sparkle className="preview-sparkle" />
    </div>
  );
}

function Projects() {
  return (
    <section className="section-wrap projects-section" id="projects">
      <SectionHeading kicker="03 / Things I've been making" note="A small collection — with more ideas in the garden.">Selected projects</SectionHeading>
      <article className="project-card">
        <div className="project-visual"><ProjectPreview /><span className="project-visual-note hand-note">a work in progress ↗</span></div>
        <div className="project-info">
          <div className="project-overline"><span>Featured project / 01</span><span className="project-status"><i /> In progress</span></div>
          <h3>Cerca Madrid</h3>
          <p className="project-subtitle">A more approachable way to explore local support resources.</p>
          <p>A web app concept for browsing food, shelter, shower and clothing resources in Madrid. The project explores opening-hours logic, filtering and accessible interface design.</p>
          <div className="tag-list project-tags"><span>Java</span><span>Spring Boot</span><span>React</span><span>H2</span><span>JUnit</span></div>
          <div className="project-actions"><a className="button button-dark" href="https://github.com/lesyeuxdekey/madrid-help" target="_blank" rel="noreferrer">View on GitHub <ArrowIcon diagonal /></a><a className="text-link" href="https://github.com/lesyeuxdekey/madrid-help#readme" target="_blank" rel="noreferrer">Read the README <ArrowIcon /></a></div>
          <p className="project-disclaimer">Portfolio note: the current dataset contains fictional test entries. This prototype is not a source of real-world assistance information.</p>
        </div>
      </article>
      <div className="project-collection-heading">
        <p className="eyebrow">02–03 / More things I've made</p>
        <p className="project-collection-note">Different ideas, same curiosity.</p>
      </div>
      <div className="project-grid-secondary">
        <article className="project-small-card">
          <div className="project-small-visual wecare-visual" aria-label="Illustrative WeCare interface preview">
            <div className="mini-browser-bar"><span /><span /><span /><small>wecare / connection made easier</small></div>
            <div className="wecare-preview-content">
              <div className="wecare-preview-heading"><span>Find your match</span><b>♡</b></div>
              <div className="wecare-people">
                <div className="wecare-person"><span className="person-avatar family-avatar">F</span><small>Families</small></div>
                <span className="people-connector">↔</span>
                <div className="wecare-person"><span className="person-avatar nanny-avatar">N</span><small>Nannies</small></div>
              </div>
              <div className="wecare-booking"><span className="booking-symbol">✳</span><span><b>Booking request</b><small>Profiles · Search · Connect</small></span><i>↗</i></div>
            </div>
            <span className="small-visual-caption">a little help, a little connection</span>
          </div>
          <div className="project-small-info">
            <div className="project-overline"><span>02 / Web application</span><span className="project-status"><i /> Project</span></div>
            <h3>WeCare</h3>
            <p className="project-subtitle">Bringing families and nannies closer.</p>
            <p>A web application designed to connect families with nannies through individual profiles, city-based searches and booking requests.</p>
            <div className="tag-list project-tags"><span>Java 17</span><span>Spring Boot</span><span>Spring Security</span><span>Thymeleaf</span><span>JPA</span><span>H2</span></div>
            <div className="project-actions"><a className="text-link" href="https://github.com/lesyeuxdekey/WeCareApp2024" target="_blank" rel="noreferrer">Explore repository <ArrowIcon diagonal /></a></div>
          </div>
        </article>
        <article className="project-small-card">
          <div className="project-small-visual trivia-visual" aria-label="Illustrative Chamber of Trivia backend preview">
            <div className="trivia-paper">
              <div className="trivia-topline"><span>THE CHAMBER</span><span>TRIVIA / DATA MODEL</span></div>
              <div className="trivia-emblem">✳</div>
              <p className="trivia-kicker">A question is just the beginning</p>
              <div className="trivia-data-row"><span>01</span><b>Question</b><small>options · answer · difficulty</small></div>
              <div className="trivia-data-row"><span>02</span><b>Category</b><small>topics · question groups</small></div>
              <div className="trivia-data-row"><span>03</span><b>Quiz session</b><small>score · result · progress</small></div>
            </div>
            <span className="small-visual-caption">curiosity, one question at a time</span>
          </div>
          <div className="project-small-info">
            <div className="project-overline"><span>03 / Quiz game backend</span><span className="project-status"><i /> In progress</span></div>
            <h3>Chamber of Trivia</h3>
            <p className="project-subtitle">A little world built around questions.</p>
            <p>A backend project for managing trivia categories, questions, answer options and quiz sessions with score tracking. The game is still in development.</p>
            <div className="tag-list project-tags"><span>Java 25</span><span>Spring Boot</span><span>Spring Data JPA</span><span>H2</span><span>Validation</span></div>
            <div className="project-actions"><a className="text-link" href="https://github.com/lesyeuxdekey/chamberoftrivia" target="_blank" rel="noreferrer">Explore repository <ArrowIcon diagonal /></a></div>
          </div>
        </article>
      </div>
      <div className="more-projects"><span className="more-projects-icon">✳</span><p>More projects will find their place here as I keep learning and building.</p><span className="more-projects-line" /></div>
    </section>
  );
}

function Toolbox() {
  const groups = [
    { title: 'Development', note: 'Tools and languages I have worked with', items: ['Java', 'JavaScript', 'PHP', 'HTML', 'CSS', 'React', 'Spring Boot'] },
    { title: 'Data & persistence', note: 'Working knowledge and practice', items: ['SQL', 'H2', 'JPA'] },
    { title: 'Tools & workflow', note: 'Building, testing and collaborating', items: ['Git', 'GitHub', 'VS Code', 'Eclipse', 'NetBeans', 'Trello', 'WordPress'] },
  ];
  return (
    <section className="toolbox-section" id="toolbox">
      <div className="section-wrap">
        <SectionHeading kicker="04 / In my toolbox" note="Tools are part of the process — curiosity does the heavy lifting.">Skills & technologies</SectionHeading>
        <div className="toolbox-grid">
          {groups.map((group, index) => <article className="toolbox-card" key={group.title}>
            <span className="toolbox-index">0{index + 1} /</span><h3>{group.title}</h3><p>{group.note}</p>
            <div className="tool-list">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
        <div className="learning-note"><span className="learning-flower">✳</span><div><p className="eyebrow">Currently exploring</p><p>Python <span>·</span> NoSQL databases <span>·</span> Kotlin & Android <span>·</span> Backend architecture</p></div></div>
      </div>
    </section>
  );
}

function Beyond() {
  const interests = [
    ['✿', 'Botany & herbalism', 'Plants, herbs and the little details of nature.'],
    ['☕', 'Tea rituals', 'A warm cup, a notebook and time to think.'],
    ['✳', 'Making things', 'Crochet, crafts and learning by hand.'],
    ['♫', 'Music & art', 'Indie sounds, visual ideas and creative rabbit holes.'],
  ];
  return (
    <section className="section-wrap beyond-section" id="beyond">
      <SectionHeading kicker="05 / Outside the screen" note="Because a good idea can grow anywhere.">Beyond the code</SectionHeading>
      <div className="beyond-intro"><p>I'm happiest when I'm learning, making or noticing something new. These little worlds keep me inspired — and often find their way into how I approach creative work.</p><span className="hand-note">the human bits matter, too ♡</span></div>
      <div className="interest-grid">{interests.map(([icon, title, description]) => <article className="interest-card" key={title}><span className="interest-icon">{icon}</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      <div className="language-strip"><span className="eyebrow">Languages</span><p><b>Spanish</b> Native <i>✳</i> <b>English</b> Advanced (C1) <i>✳</i> <b>French</b> Intermediate</p></div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner section-wrap">
        <p className="eyebrow">06 / Your turn</p>
        <h2>Have something<br /><em>good growing?</em></h2>
        <p className="contact-copy">I'm open to internship opportunities, thoughtful collaborations and conversations about building useful things.</p>
        <a className="button button-light" href="mailto:keylinjaimes13@gmail.com">Let's talk <ArrowIcon diagonal /></a>
        <div className="contact-links"><a href="https://github.com/lesyeuxdekey" target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a><a href="https://www.linkedin.com/in/keylinjaimes/" target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a><a href="mailto:keylinjaimes13@gmail.com">Email <ArrowIcon diagonal /></a></div>
        <Sparkle className="contact-sparkle-one" /><Sparkle className="contact-sparkle-two" /><LeafDoodle className="contact-leaf" />
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer section-wrap"><a className="footer-wordmark" href="#home">les yeux de key <span>✿</span></a><p>Made with curiosity, care & a little bit of code.</p><a href="#home" className="back-top">Back to top ↑</a><small>© {new Date().getFullYear()} Keylin. All rights reserved.</small></footer>;
}

export default function App() {
  return <><Header /><main><Hero /><About /><Experience /><Projects /><Toolbox /><Beyond /><Contact /></main><Footer /></>;
}
