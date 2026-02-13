export default function App() {
  return (
    <div className="bg-gray-950 text-gray-200 min-h-screen">

      <Navbar />

      <Hero />

      <Section id="skills" title="Skills">
  <div className="grid md:grid-cols-3 gap-6">

    <Skill
      title="Backend"
      items={[
        "Python (Django, Frappe)",
        "PHP (Laravel)",
        "REST APIs",
        "Socket.io",
        "Redis",
      ]}
    />

    <Skill
      title="Frontend"
      items={[
        "JavaScript",
        "HTML / CSS",
        "Bootstrap",
        "Tailwind",
        "React",
      ]}
    />

    <Skill
      title="Databases & Systems"
      items={[
        "PostgreSQL",
        "MySQL",
        "Elasticsearch",
        "ERPNext / Frappe ERP",
        "Salesforce CRM",
        "Asterisk / Call Systems",
      ]}
    />

  </div>
</Section>
<Section id="experience" title="Experience">

  <div className="space-y-8">

    <Experience
      company="Atria Solutions / Data Consult"
      role="Full Stack Software Developer / CRM Expert"
      period="Oct 2023 – Present"
      points={[
        "Designed and developed a full ERP system using the Frappe framework (Python-based).",
        "Worked on multiple Laravel projects delivering scalable backend solutions.",
        "Implemented multi-currency accounting to support Lebanese market requirements.",
        "Integrated ERP with Salesforce CRM to automate sales workflows.",
        "Provided end-to-end ERP support, enhancements, and maintenance.",
        "Conducted code reviews and rigorous testing to ensure high-quality deliverables.",
      ]}
    />

    <Experience
      company="Data Consult – Lebanon"
      role="Full Stack Software Developer"
      period="Jan 2022 – Oct 2023"
      points={[
        "Help in Building telecom reporting and call recording systems.",
        "Developed billing platforms for call management.",
        "Created real-time chat using Socket.io and Redis.",
        "Worked across full SDLC from design to deployment.",
      ]}
    />

    <Experience
      company="Multiframes – Lebanon"
      role="Full Stack Developer"
      period="Aug 2020 – Jan 2022"
      points={[
        "Developed APIs, CMS platforms, and mobile applications.",
        "Added new features across multiple projects.",
      ]}
    />

  </div>

</Section>


  <Section id="projects" title="Projects">
  <div className="grid md:grid-cols-2 gap-6">

    <Project
      title="Enterprise ERP System (Frappe)"
      desc="Designed and developed a full ERP platform including Accounting, multi-currency support, and business workflows for Lebanese market requirements."
      tech="Python • Frappe • JavaScript • PostgreSQL"
    />

    <Project
      title="Salesforce ↔ ERP Integration"
      desc="Integrated ERP system with Salesforce CRM to automate opportunities and sales orders, eliminating manual data entry."
      tech="Python • Frappe • Salesforce API"
    />

    <Project
      title="Telecom Reporting & Call Recording"
      desc="Built reporting and call recording systems for Cisco data centers using Laravel, Node-RED, Redis, Elasticsearch and Asterisk."
      tech="Laravel • Node.js • Redis • Elasticsearch • Asterisk"
    />

    <Project
      title="NGO CRM System"
      desc="Designed and contributed to the development of a CRM system for an NGO to manage beneficiaries, cases, and internal workflows."
      tech="Laravel • MySQL • JavaScript"
    />

    <Project
      title="Billing & Call Management System"
      desc="Created billing and call management platform handling telecom usage and reporting."
      tech="Laravel • Node-RED • MySQL • JavaScript"
    />

    <Project
      title="CSV Data Import Engine"
      desc="High-volume CSV importer (100k+ rows) with validation and async processing."
      tech="Django • PostgreSQL • Celery"
    />

  </div>
</Section>


      <Section id="contact" title="Contact">
        <div className="space-y-2 text-center">
  <p>
    Email:{" "}
    <a
      href="mailto:mazenbanna15@gmail.com"
      className="text-indigo-400 hover:underline"
    >
      mazenbanna15@gmail.com
    </a>
  </p>

  <p>
    Phone:{" "}
    <a
      href="tel:+96176455344"
      className="text-indigo-400 hover:underline"
    >
      +961 76455344
    </a>
  </p>

  <p>
    LinkedIn:{" "}
    <a
      href="https://www.linkedin.com/in/mazen-banna"
      target="_blank"
      rel="noopener noreferrer"
      className="text-indigo-400 hover:underline"
    >
      www.linkedin.com/in/mazen-banna
    </a>
  </p>
</div>
      </Section>

      <Footer />

    </div>
  )
}

/* Components */

function Navbar() {
  return (
    <nav className="fixed w-full bg-gray-950/80 backdrop-blur border-b border-gray-800 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
        <span className="font-bold">Mazen</span>
        <div className="space-x-6 text-sm">
          <a href="#skills" className="hover:text-indigo-400 transition">Skills</a>
          <a href="#projects" className="hover:text-indigo-400 transition">Projects</a>
          <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="pt-44 pb-32 text-center max-w-4xl mx-auto px-6 relative">

      <div className="absolute inset-0 blur-3xl opacity-30 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

      <div className="relative">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 text-transparent bg-clip-text">
          Mazen Banna
        </h1>

        <p className="text-xl text-gray-300">
          Software Developer
        </p>

<p className="mt-6 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
  Full Stack Developer with experience in Python (Frappe, Django) and Laravel. 
  I build scalable ERP and SaaS applications, streamline workflows, and deliver clean, production-ready code.
</p>

<p className="mt-4 text-gray-400 max-w-3xl mx-auto">
  Passionate about creating solutions that have real impact.
</p>


        <div className="mt-10 flex justify-center gap-4">

  <a
    href="#projects"
    className="bg-gradient-to-r from-indigo-500 to-pink-500 px-8 py-3 rounded-xl font-semibold glow hover:scale-110 transition"
  >
    View Projects
  </a>

  <a
    href="/MazenALBanna-CV.pdf"
    target="_blank"
    className="px-8 py-3 rounded-xl border border-indigo-500 text-indigo-400 hover:bg-indigo-500 hover:text-white transition"
  >
    Download CV
  </a>

</div>

      </div>
    </section>
  )
}


function Section({ id, title, children }) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold mb-12">{title}</h2>
      {children}
    </section>
  )
}

function Skill({ title, items }) {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 hover:ring-2 hover:ring-indigo-500 transition">
      <h3 className="font-semibold mb-4">{title}</h3>
      <ul className="text-gray-400 space-y-1">
        {items.map(i => <li key={i}>{i}</li>)}
      </ul>
    </div>
  )
}

function Project({ title, desc, tech }) {
  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 hover:scale-105 hover:ring-2 hover:ring-pink-500 transition shadow-lg">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-gray-400 mt-2">{desc}</p>
      <p className="text-sm text-gray-500 mt-3">{tech}</p>
    </div>
  )
}
function Experience({ company, role, period, points }) {
  return (
    <div className="bg-gray-900 rounded-2xl p-6 hover:ring-2 hover:ring-indigo-500 transition">
      <h3 className="text-xl font-semibold">{company}</h3>
      <p className="text-indigo-400">{role}</p>
      <p className="text-sm text-gray-500 mb-4">{period}</p>

      <ul className="list-disc list-inside text-gray-400 space-y-1">
        {points.map(p => <li key={p}>{p}</li>)}
      </ul>
    </div>
  )
}


function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
      © {new Date().getFullYear()} Mazen Banna
    </footer>
  )
}
