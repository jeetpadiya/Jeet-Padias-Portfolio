import Header from "./components/Header";
import RepairLab from "./components/RepairLab";
import {
  ContactForm,
  ServiceLink,
  ServiceProvider,
} from "./components/Contact";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Header />
      <main id="top" tabIndex={-1}>
        <ServiceProvider>
          <Hero />
          <Services />
          <Work />
          <Process />
          <About />
          <FAQ />
          <Contact />
        </ServiceProvider>
      </main>
      <Footer />
    </>
  );
}

function Hero() {
  return (
    <section className="hero dark" data-od-id="hero">
      <div className="wrap">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow">
              Freelance React &amp; Next.js developer
            </div>
            <h1>
              Fix the bugs.
              <br />
              Ship with <span>confidence.</span>
            </h1>
            <p>
              I’m Jeet, a freelance developer helping startups and digital
              agencies fix broken interfaces, ship responsive frontends, and
              connect the tools their businesses rely on.
            </p>
            <div className="actions">
              <ServiceLink className="button primary" service="Bug fixing">
                Get help with a bug
              </ServiceLink>
              <a className="button secondary" href="#work">
                View my work
              </a>
            </div>
            <p className="availability">
              <span className="dot"></span>Available for remote freelance
              projects worldwide
            </p>
          </div>
          <RepairLab />
        </div>
        <div className="stackline">
          <span className="stacklabel">Tools I work with</span>
          <span className="chip">React</span>
          <span className="chip">Next.js</span>
          <span className="chip">TypeScript</span>
          <span className="chip">Tailwind CSS</span>
          <span className="chip">Node.js</span>
          <span className="chip">n8n</span>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" data-od-id="services" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Services</div>
            <h2>
              Start with what
              <br />
              needs fixing.
            </h2>
          </div>
          <p>
            A single bug can be the start of a productive relationship. Get
            focused help now, then scale up when you need more support.
          </p>
        </div>
        <div className="services">
          <article className="service feature">
            <div className="svc-top">
              <span className="service-icon">/!</span>
              <span className="marker">Start here</span>
            </div>
            <h3>Bug fixing &amp; troubleshooting</h3>
            <p>
              Small issues can block a release or frustrate customers. I
              investigate the problem, scope the change, and test the fix before
              handing it back.
            </p>
            <ul className="bullet">
              <li>React and Next.js component or routing issues</li>
              <li>Responsive layouts, CSS and form validation</li>
              <li>API errors and broken UI functionality</li>
            </ul>
            <div className="fix-scope">
              <strong>Ideal first project</strong>
              <span>
                A reproducible issue, clear expected behaviour, and access to
                the relevant code.
              </span>
            </div>
            <ServiceLink className="button bug-cta" service="Bug fixing">
              Get a scoped quote
            </ServiceLink>
          </article>
          <article className="service">
            <div className="svc-top">
              <span className="service-icon">[ ]</span>
            </div>
            <h3>Figma to frontend</h3>
            <p>
              Turn your designs into responsive, maintainable web interfaces
              with careful attention to spacing and detail.
            </p>
            <ul className="bullet">
              <li>Pixel-accurate React or Next.js development</li>
              <li>Responsive desktop, tablet and mobile layouts</li>
              <li>Reusable TypeScript components</li>
            </ul>
            <ServiceLink className="textlink" service="Figma to frontend">
              Discuss a design
            </ServiceLink>
          </article>
          <article className="service">
            <div className="svc-top">
              <span className="service-icon">: :</span>
            </div>
            <h3>n8n automation</h3>
            <p>
              Connect tools, remove repetitive manual tasks and make your
              everyday workflows more dependable.
            </p>
            <ul className="bullet">
              <li>Webhook-based workflows</li>
              <li>API and app-to-app integration</li>
              <li>Automated data processing and notifications</li>
            </ul>
            <ServiceLink className="textlink" service="n8n automation">
              Discuss a workflow
            </ServiceLink>
          </article>
          <article className="service">
            <div className="svc-top">
              <span className="service-icon">{"{ }"}</span>
            </div>
            <h3>Full-stack &amp; API development</h3>
            <p>
              Build new features and web applications with a structured approach
              to frontend, backend and data.
            </p>
            <ul className="bullet">
              <li>Next.js, React and Node.js applications</li>
              <li>REST APIs and external integrations</li>
              <li>MongoDB, PostgreSQL and authentication</li>
            </ul>
            <ServiceLink
              className="textlink"
              service="Full-stack & API development"
            >
              Discuss a project
            </ServiceLink>
          </article>
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="section work" id="work" data-od-id="work">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">Selected personal projects</div>
            <h2>
              Work that shows
              <br />
              how I think.
            </h2>
          </div>
          <p>
            Explore my independent projects to see how I approach UI, state
            management, backend architecture and integration.
          </p>
        </div>
        <div className="work-grid">
          <article className="project">
            <div className="project-visual">
              <div className="v-label">
                Talent Node · illustrative feature preview
              </div>
              <div className="product-mock">
                <div className="product-header">
                  <span className="ball"></span>
                  <span className="ball"></span>
                  <span className="ball"></span>
                  <span className="project-title-mini">Talent Node</span>
                </div>
                <div className="product-layout">
                  <div className="product-sidebar">
                    <i className="side-line active"></i>
                    <i className="side-line"></i>
                    <i className="side-line"></i>
                    <i className="side-line"></i>
                  </div>
                  <div className="kanban">
                    <div className="kanban-title">Candidate pipeline</div>
                    <div className="kanban-cols">
                      <div className="kanban-col">
                        <b>Applied</b>
                        <div className="candidate">
                          <i></i>
                          <i></i>
                        </div>
                        <div className="candidate">
                          <i></i>
                          <i></i>
                        </div>
                      </div>
                      <div className="kanban-col">
                        <b>Interview</b>
                        <div className="candidate">
                          <i></i>
                          <i></i>
                        </div>
                      </div>
                      <div className="kanban-col">
                        <b>Offer</b>
                        <div className="candidate">
                          <i></i>
                          <i></i>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="project-info">
              <div className="meta">Web application · Personal project</div>
              <h3>Talent Node</h3>
              <p>
                A multi-tenant applicant tracking system with role-based access,
                candidate pipelines and client-side state caching.
              </p>
              <div className="tech">
                <span>Next.js</span>
                <span>TanStack Query</span>
                <span>MongoDB</span>
                <span>RBAC</span>
              </div>
              <a
                className="link"
                href="https://talent-node.vercel.app/"
                target="_blank"
                rel="noopener"
              >
                View live project
              </a>
            </div>
          </article>
          <article className="project">
            <div className="project-visual rag">
              <div className="v-label">JuriDesk · architecture concept</div>
              <div className="rag-flow">
                <div className="rag-node">
                  <span>▤</span>Documents
                </div>
                <div className="rag-node">
                  <span>◇</span>Vector search
                </div>
                <div className="rag-node">
                  <span>{"{ }"}</span>Retrieval
                </div>
              </div>
              <div className="rag-output">
                <span>▣</span>
                <div>
                  Relevant legal context<i></i>
                  <i></i>
                </div>
              </div>
            </div>
            <div className="project-info">
              <div className="meta">AI &amp; backend · In development</div>
              <h3>JuriDesk</h3>
              <p>
                A retrieval-augmented generation project for Indian labour law
                context, combining document parsing, vector search and grounded
                responses.
              </p>
              <div className="tech">
                <span>Node.js</span>
                <span>LangChain</span>
                <span>Vector DB</span>
                <span>RAG</span>
              </div>
              <a
                className="link"
                href="https://github.com/jeetpadiya"
                target="_blank"
                rel="noopener"
              >
                Explore my GitHub
              </a>
            </div>
          </article>
        </div>
        <div style={{ marginTop: 28 }}>
          <a
            className="button outline"
            href="https://jeet-padia-s-portfolio.vercel.app/"
            target="_blank"
            rel="noopener"
          >
            View my engineering portfolio
          </a>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" data-od-id="process" className="section">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="eyebrow">How we work</div>
            <h2>
              Clear scope.
              <br />
              Clear communication.
            </h2>
          </div>
          <p>
            A straightforward process built for smaller tasks and longer-term
            collaboration.
          </p>
        </div>
        <div className="process-grid">
          <article className="step">
            <div className="step-num">01 / Understand</div>
            <h3>Share the problem</h3>
            <p>
              Tell me what is not working, provide a link or screenshot, and
              share the expected behaviour. I’ll review whether it fits my
              skills.
            </p>
          </article>
          <article className="step">
            <div className="step-num">02 / Agree</div>
            <h3>Define the scope</h3>
            <p>
              We agree on the deliverables, access needed, timeline and quote
              before work begins. If new issues appear, we discuss them first.
            </p>
          </article>
          <article className="step">
            <div className="step-num">03 / Deliver</div>
            <h3>Fix, test and hand over</h3>
            <p>
              I implement the agreed changes, verify the result against the
              requirements and explain what was changed.
            </p>
          </article>
        </div>
        <div className="process-note">
          <strong>Working with an agency?</strong> I'm open to ongoing
          development support and white-label collaboration.
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about-section" data-od-id="about">
      <div className="wrap about-wrap">
        <div className="about-identity">
          <span className="identity-mark" aria-hidden="true">
            JP
          </span>
          <div>
            <h2>Hi, I’m Jeet.</h2>
            <p>Independent developer based in India.</p>
            <div className="about-socials">
              <a
                href="https://github.com/jeetpadiya"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/jeet-padia-719557274/"
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="about-content">
          <p>
            I enjoy solving the practical problems that make software harder to
            use: broken components, awkward layouts, unreliable integrations and
            repetitive workflows.
          </p>
          <p>
            My background is in full-stack web development, with a focus on
            React, Next.js, TypeScript and Node.js. I’m open to small one-off
            fixes and longer-term freelance collaboration with teams worldwide.
          </p>
          <a
            className="link"
            href="https://jeet-padia-s-portfolio.vercel.app/"
            target="_blank"
            rel="noopener"
          >
            Explore my engineering portfolio
          </a>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section work" data-od-id="faq">
      <div className="wrap faq-wrap">
        <div>
          <div className="eyebrow">FAQ</div>
          <h2>Before we start.</h2>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Can you fix a small issue without a full redesign?
            </summary>
            <p>
              Yes. A focused bug-fixing task is a great place to start. I'll
              first review its scope and confirm that I can help.
            </p>
          </details>
          <details>
            <summary>How much will a fix cost?</summary>
            <p>
              Pricing depends on the issue and codebase. I'll provide a quote
              after reviewing the requirements, before beginning the agreed
              work.
            </p>
          </details>
          <details>
            <summary>Can you work with an existing codebase?</summary>
            <p>
              Yes, especially React and Next.js applications. I’ll review the
              relevant code and expected behaviour before agreeing to a task.
            </p>
          </details>
          <details>
            <summary>Do you work remotely with international clients?</summary>
            <p>
              Yes. I'm based in India and available for remote collaboration
              with clients and agencies worldwide. We can agree on communication
              and deadlines in advance.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" data-od-id="contact" className="contact dark">
      <div className="wrap contact-grid">
        <div>
          <div className="eyebrow">Get in touch</div>
          <h2>
            Have something
            <br />
            that needs fixing?
          </h2>
          <p className="intro">
            Tell me what is broken, what you would like to build, or what you
            want to automate. We can start with a focused task.
          </p>
          <div className="contact-methods">
            <div>
              <small>Email me directly</small>
              <a href="mailto:jeetpadiya4@gmail.com">jeetpadiya4@gmail.com</a>
            </div>
            <div>
              <small>Connect or explore my code</small>
              <a
                href="https://www.linkedin.com/in/jeet-padia-719557274/"
                target="_blank"
                rel="noopener"
              >
                LinkedIn
              </a>{" "}
              ·{" "}
              <a
                href="https://github.com/jeetpadiya"
                target="_blank"
                rel="noopener"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          © <span id="year">{new Date().getFullYear()}</span> Jeet Padia ·
          Independent developer
        </div>
        <div className="foot-links">
          <a
            href="https://github.com/jeetpadiya"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/jeet-padia-719557274/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
