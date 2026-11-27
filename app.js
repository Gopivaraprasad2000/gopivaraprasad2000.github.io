/* Gopi Kosuri portfolio — React components (React 18 + htm, no build step).
   Content lives in content.js. */
(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const html = htm.bind(React.createElement);
  const C = window.PORTFOLIO;

  /* ---------- icons (Lucide paths, ISC license) ---------- */
  const PATHS = {
    arrowUpRight: '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    arrowUp: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    menu: '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    pass: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
    fail: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
    blocked: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>'
  };
  const Icon = ({ name, className }) =>
    html`<svg className=${className || ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" dangerouslySetInnerHTML=${{ __html: PATHS[name] }}></svg>`;

  const STATUS_ICON = { Passed: "pass", Failed: "fail", Blocked: "blocked" };
  const Status = ({ s }) => html`<span className=${"st " + s}><${Icon} name=${STATUS_ICON[s]} />${s}</span>`;

  const SECTIONS = [
    ["projects", "Projects"],
    ["experience", "Experience"],
    ["about", "About"],
    ["skills", "Skills"],
    ["contact", "Contact"]
  ];
  const mailto = "mailto:" + C.person.email;
  const hasResume = !!C.person.resumeUrl;

  /* Resume control: a real download when a file is configured,
     otherwise an honest "Request resume" email link. */
  const ResumeButton = ({ variant = "ghost", small }) =>
    hasResume
      ? html`<a className=${"btn " + variant + (small ? " small" : "")} href=${C.person.resumeUrl} download>
          <${Icon} name="download" />Download resume</a>`
      : html`<a className=${"btn " + variant + (small ? " small" : "")} href=${mailto + "?subject=Resume%20request"}>
          <${Icon} name="file" />Request resume</a>`;

  /* ---------- navigation ---------- */
  function Nav() {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("");
    useEffect(() => {
      if (!("IntersectionObserver" in window)) return;
      const io = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
        { rootMargin: "-45% 0px -50% 0px" }
      );
      SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
      return () => io.disconnect();
    }, []);
    useEffect(() => {
      const onKey = (e) => e.key === "Escape" && setOpen(false);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, []);
    const links = SECTIONS.map(([id, label]) =>
      html`<a key=${id} href=${"#" + id} aria-current=${active === id ? "true" : undefined} onClick=${() => setOpen(false)}>${label}</a>`);
    return html`<header className="nav">
      <div className="container">
        <a className="brand" href="#top" aria-label=${C.person.shortName + ", back to top"}><i></i>${C.person.shortName}</a>
        <nav className="navlinks" aria-label="Main">${links}</nav>
        <div className="navright">
          <span className="hide-sm"><${ResumeButton} small /></span>
          <a className="iconbtn hide-sm" href=${C.person.linkedin} aria-label="LinkedIn profile"><${Icon} name="linkedin" /></a>
          <a className="iconbtn hide-sm" href=${mailto} aria-label=${"Email " + C.person.email}><${Icon} name="mail" /></a>
          ${C.person.github && html`<a className="iconbtn hide-sm" href=${C.person.github} aria-label="GitHub profile"><${Icon} name="github" /></a>`}
          <button className="iconbtn menu" type="button" aria-expanded=${open} aria-controls="mnav" aria-label=${open ? "Close menu" : "Open menu"} onClick=${() => setOpen(!open)}>
            <${Icon} name=${open ? "x" : "menu"} />
          </button>
        </div>
      </div>
      <nav id="mnav" className="mobile" hidden=${!open} aria-label="Mobile">
        ${links}
        <a href=${C.person.linkedin}>LinkedIn</a>
        <a href=${mailto}>${C.person.email}</a>
      </nav>
    </header>`;
  }

  /* ---------- hero ---------- */
  const Hero = () => html`<section className="hero" id="top" aria-labelledby="hero-title">
    <div className="container">
      <div>
        <div className="badge"><span className="live" aria-hidden="true"></span>${C.person.availability}</div>
        <p className="who"><b>${C.person.name}</b> · ${C.person.titles}</p>
        <h1 id="hero-title">${C.person.headline.map((l) => html`<span key=${l}>${l}</span>`)}</h1>
        <p className="intro">${C.person.intro}</p>
        <div className="where">
          <span><${Icon} name="pin" />${C.person.location}</span>
          <span><${Icon} name="globe" />${C.person.flexibility}</span>
        </div>
        <div className="ctas">
          <a className="btn primary" href="#projects">View my work<${Icon} name="arrowRight" className="arr" /></a>
          <${ResumeButton} />
          <a className="btn ghost" href="#contact">Contact me</a>
        </div>
      </div>
      <aside className="focus" aria-labelledby="focus-title">
        <h2 id="focus-title">Focus areas</h2>
        <ul>${C.focusAreas.map((f) => html`<li key=${f}>${f}</li>`)}</ul>
      </aside>
    </div>
  </section>`;

  /* ---------- metrics ---------- */
  const Metrics = () => html`<section className="metrics" aria-label="Professional achievements">
    <div className="container">
      <div className="mgrid">
        ${C.metrics.map((m) => html`<div className="metric" key=${m.label}>
          <div className="v">${m.value}</div><div className="l">${m.label}</div><div className="n">${m.note}</div></div>`)}
      </div>
      <div className="msub">${C.metricsSecondary.map((s) => html`<span key=${s}>${s}</span>`)}<em>${C.metricsNote}</em></div>
    </div>
  </section>`;

  /* ---------- case study modal ---------- */
  function Modal({ study, onClose }) {
    const ref = useRef(null);
    useEffect(() => {
      const prev = document.activeElement;
      const node = ref.current;
      node && node.querySelector(".close").focus();
      document.body.style.overflow = "hidden";
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
        if (e.key === "Tab" && node) {
          const f = node.querySelectorAll('button,[href],[tabindex]:not([tabindex="-1"])');
          const first = f[0], last = f[f.length - 1];
          if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      };
      document.addEventListener("keydown", onKey);
      return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev && prev.focus && prev.focus(); };
    }, []);
    const List = ({ items }) => html`<ul>${items.map((i) => html`<li key=${i}>${i}</li>`)}</ul>`;
    const S = ({ t, children, full }) => html`<section className=${full ? "full" : ""}><h3>${t}</h3>${children}</section>`;
    return html`<div className="overlay" onMouseDown=${(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="cs-title" ref=${ref}>
        <button className="iconbtn close" type="button" aria-label="Close case study" onClick=${onClose}><${Icon} name="x" /></button>
        <div className="cat">${study.category}</div>
        <h2 id="cs-title">${study.title}</h2>
        <div className="dgrid">
          <${S} t="Overview" full><p>${study.overview}</p><//>
          <${S} t="Classification"><p>${study.classification}</p><//>
          <${S} t="Testing objective"><p>${study.objective}</p><//>
          <${S} t="My responsibilities"><${List} items=${study.responsibilities} /><//>
          <${S} t="Scope of testing"><${List} items=${study.scope} /><//>
          <${S} t="Methodology"><${List} items=${study.methodology} /><//>
          <${S} t="Tools used"><${List} items=${study.tools} /><//>
          <${S} t="Challenges and risks"><${List} items=${study.risks} /><//>
          <${S} t="Representative scenarios"><${List} items=${study.scenarios} /><//>
          <${S} t="Types of findings"><${List} items=${study.findings} /><//>
          <${S} t="Verified outcomes"><${List} items=${study.outcomes} /><//>
          <${S} t="Skills demonstrated"><div className="tags">${study.skills.map((s) => html`<span className="tag" key=${s}>${s}</span>`)}</div><//>
          <${S} t="Lessons learned"><${List} items=${study.lessons} /><//>
          <${S} t="Confidentiality" full><p className="note">Scenarios are written at a general level. No internal ticket IDs, URLs, screenshots, customer data or business logic are shown.</p><//>
        </div>
      </div>
    </div>`;
  }

  /* ---------- case studies ---------- */
  function CaseStudies() {
    const [openId, setOpenId] = useState(null);
    const study = C.caseStudies.find((s) => s.id === openId);
    const last = C.caseStudies.length - 1;
    return html`<section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title">Selected QA case studies</h2>
        <p className="lede">Real testing work on payments, devices, workflows and release process, plus one independent performance project. Open any card for the full case study.</p>
        <div className="cards">
          ${C.caseStudies.map((s, i) => {
            const wide = i === last && C.caseStudies.length % 3 === 1;
            const body = html`<div className="top"><div><div className="cat">${s.category}</div><h3>${s.title}</h3></div>
                <span className="go" aria-hidden="true"><${Icon} name="arrowUpRight" /></span></div>`;
            return html`<button key=${s.id} type="button" className=${"card" + (wide ? " wide" : "")} onClick=${() => setOpenId(s.id)} aria-haspopup="dialog">
              ${wide
                ? html`<div className="inner"><div>${body}<p>${s.summary}</p></div><div><div className="tags">${s.tags.map((t) => html`<span className="tag" key=${t}>${t}</span>`)}</div><div className="more">View case study</div></div></div>`
                : html`${body}<p>${s.summary}</p><div className="tags">${s.tags.map((t) => html`<span className="tag" key=${t}>${t}</span>`)}</div><div className="more">View case study</div>`}
            </button>`;
          })}
        </div>
      </div>
      ${study && html`<${Modal} study=${study} onClose=${() => setOpenId(null)} />`}
    </section>`;
  }

  /* ---------- experience ---------- */
  const Experience = () => html`<section className="section" id="experience" aria-labelledby="exp-title">
    <div className="container">
      <h2 id="exp-title">Experience</h2>
      <p className="lede">Paid QA work, unpaid projects and earlier engineering work, each labelled for what it was.</p>
      <div className="timeline">
        ${C.experience.map((j) => html`<article className="job" key=${j.role + j.org}>
          <div className="when"><b>${j.role}</b><span className="org">${j.org}</span><br />${j.dates}<br />${j.type}</div>
          <div>
            <p>${j.summary}</p>
            ${j.points.length > 0 && html`<ul>${j.points.map((p) => html`<li key=${p}>${p}</li>`)}</ul>`}
            <div className="tags">
              ${/Unpaid|volunteer/i.test(j.type) && html`<span className="tag flag">${/volunteer/i.test(j.type) ? "Unpaid volunteer" : "Unpaid project"}</span>`}
              ${j.tags.map((t) => html`<span className="tag" key=${t}>${t}</span>`)}
            </div>
          </div>
        </article>`)}
      </div>
    </div>
  </section>`;

  /* ---------- about ---------- */
  const About = () => html`<section className="section" id="about" aria-labelledby="about-title">
    <div className="container about">
      <div><h2 id="about-title">About me</h2><p className="big">From inspecting highways to inspecting software: same habit, different material.</p></div>
      <div>${C.about.map((p) => html`<p key=${p.slice(0, 20)}>${p}</p>`)}</div>
    </div>
  </section>`;

  /* ---------- skills ---------- */
  const Skills = () => html`<section className="section" id="skills" aria-labelledby="skills-title">
    <div className="container">
      <h2 id="skills-title">Skills and expertise</h2>
      <p className="lede">Grouped by how I use them. Professional means used in paid QA work; independent practice means learning projects and courses.</p>
      <div className="sgrid">
        ${C.skills.map((g) => html`<div className="sbox" key=${g.group}>
          <h3>${g.group}</h3><div className=${"lvl" + (g.level === "Independent" ? " ind" : "")}>${g.level === "Independent" ? "Independent practice" : "Professional experience"}</div>
          <div className="tags">${g.items.map((s) => html`<span className="tag" key=${s}>${s}</span>`)}</div></div>`)}
      </div>
    </div>
  </section>`;

  /* ---------- approach ---------- */
  function Approach() {
    const [i, setI] = useState(4);
    return html`<section className="section" id="approach" aria-labelledby="approach-title">
      <div className="container">
        <h2 id="approach-title">How I approach software quality</h2>
        <p className="lede">Eight steps I follow on every feature. Select a step to see what it means in practice.</p>
        <div className="flow" role="group" aria-label="QA workflow steps">
          ${C.approach.map((s, n) => html`<button key=${s.step} type="button" className="stepbtn" aria-pressed=${i === n} aria-controls="stepdetail" onClick=${() => setI(n)}>
            <small>Step ${n + 1}</small><span>${s.step}</span></button>`)}
        </div>
        <p className="stepdetail" id="stepdetail" aria-live="polite"><b>${C.approach[i].step}.</b> ${C.approach[i].text}</p>
        <div className="philo">
          <blockquote>${C.philosophy}</blockquote>
          <div><p className="note" style=${{ marginBottom: "6px" }}>Before I mark anything as passed, I ask:</p>
            <ul>${C.questions.map((q) => html`<li key=${q}>${q}</li>`)}</ul></div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- QA demo ---------- */
  function Demo() {
    const D = C.demo;
    const [filter, setFilter] = useState("All");
    const [open, setOpen] = useState("TC-102");
    const counts = ["Passed", "Failed", "Blocked"].reduce((a, s) => ((a[s] = D.testCases.filter((t) => t.status === s).length), a), {});
    const rows = D.testCases.filter((t) => filter === "All" || t.status === filter);
    const defectFor = (id) => D.defects.find((d) => d.id === id);
    return html`<section className="section" id="demo" aria-labelledby="demo-title">
      <div className="container">
        <h2 id="demo-title">QA in practice</h2>
        <p className="lede">How I write test cases and defect reports, shown on a made-up app so no employer data is exposed.</p>
        <div className="demo-label">Portfolio demonstration: fictional sample testing data</div>
        <div className="demo">
          <div className="demohead">
            <span className="app">${D.app}</span>
            <div className="summary" aria-label="Run summary">
              <span>${D.testCases.length} cases</span>
              <${Status} s="Passed" />${" "}<span>${counts.Passed}</span>
              <${Status} s="Failed" />${" "}<span>${counts.Failed}</span>
              <${Status} s="Blocked" />${" "}<span>${counts.Blocked}</span>
            </div>
          </div>
          <div className="filters" role="group" aria-label="Filter test cases by status">
            ${["All", "Passed", "Failed", "Blocked"].map((f) => html`<button key=${f} type="button" className="fbtn" aria-pressed=${filter === f} onClick=${() => setFilter(f)}>${f}${f !== "All" ? " (" + counts[f] + ")" : " (" + D.testCases.length + ")"}</button>`)}
          </div>
          <div>
            ${rows.length === 0 && html`<div className="empty">No test cases with this status.</div>`}
            ${rows.map((t) => {
              const isOpen = open === t.id;
              const d = t.defect && defectFor(t.defect);
              return html`<div className="tcrow" key=${t.id}>
                <button type="button" className="tcbtn" aria-expanded=${isOpen} aria-controls=${"tc-" + t.id} onClick=${() => setOpen(isOpen ? null : t.id)}>
                  <span className="id">${t.id}</span><span className="mod">${t.module}</span><span className="sc">${t.scenario}</span><${Status} s=${t.status} /><${Icon} name="chevron" className="chev" />
                </button>
                ${isOpen && html`<div className="tcbody" id=${"tc-" + t.id}>
                  <div><h4>Preconditions</h4>${t.pre}</div>
                  <div><h4>Module</h4>${t.module}</div>
                  <div className="full"><h4>Test steps</h4><ol>${t.steps.map((s) => html`<li key=${s}>${s}</li>`)}</ol></div>
                  <div><h4>Expected result</h4>${t.expected}</div>
                  <div><h4>Actual result</h4>${t.actual}</div>
                  <div><h4>Status</h4><${Status} s=${t.status} /></div>
                  <div><h4>Retest status</h4>${t.retest}</div>
                  ${d && html`<div className="full defect" aria-label=${"Defect report " + d.id}>
                    <div className="dh"><b>${d.id}</b><span>${d.summary}</span></div>
                    <div className="dgrid2">
                      <div><h4>Environment</h4>${d.env}</div>
                      <div><h4>Severity · Priority · Status</h4><span className="pill">${d.severity}</span> <span className="pill">${d.priority}</span> <span className="pill">${d.status}</span></div>
                      <div className="full" style=${{ gridColumn: "1/-1" }}><h4>Steps to reproduce</h4><ol>${d.steps.map((s) => html`<li key=${s}>${s}</li>`)}</ol></div>
                      <div><h4>Expected</h4>${d.expected}</div>
                      <div><h4>Actual</h4>${d.actual}</div>
                    </div>
                  </div>`}
                </div>`}
              </div>`;
            })}
          </div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- education ---------- */
  const Education = () => {
    const E = C.education;
    return html`<section className="section" id="education" aria-labelledby="edu-title">
      <div className="container">
        <h2 id="edu-title">Education and training</h2>
        <p className="lede">Degrees, course completion certificates and what I'm exploring next, kept separate so nothing reads as more than it is.</p>
        <div className="egrid">
          <div className="ebox"><h3>Academic qualifications</h3>
            ${E.degrees.map((d) => html`<div className="eitem" key=${d.name}><b>${d.name}</b><span>${d.school} · ${d.dates}${d.note ? " · " + d.note : ""}</span></div>`)}</div>
          <div className="ebox"><h3>Course completion certificates</h3>
            ${E.courses.map((c) => html`<div className="eitem" key=${c.name}><b>${c.name}</b><span>${c.issuer} · ${c.date}</span></div>`)}</div>
          <div className="ebox"><h3>Professional certifications</h3>
            ${E.certifications.length
              ? E.certifications.map((c) => html`<div className="eitem" key=${c.name}><b>${c.name}</b><span>${c.issuer} · ${c.date}</span></div>`)
              : html`<div className="eitem"><b>None earned yet</b><span>Exploring: ${E.exploring.join(", ")}</span></div>`}</div>
        </div>
      </div>
    </section>`;
  };

  /* ---------- contact ---------- */
  function Contact() {
    const [copied, setCopied] = useState("");
    const copy = useCallback(async () => {
      try { await navigator.clipboard.writeText(C.person.email); setCopied("Email copied"); }
      catch (e) { setCopied("Copy blocked here; select the address instead"); }
      setTimeout(() => setCopied(""), 2500);
    }, []);
    return html`<section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div>
          <h2 id="contact-title">${C.contact.heading}</h2>
          <p className="lede" style=${{ marginBottom: "26px" }}>${C.contact.text}</p>
          <div className="ctas">
            <a className="btn primary" href=${mailto}><${Icon} name="mail" />Contact me</a>
            <a className="btn ghost" href=${C.person.linkedin}><${Icon} name="linkedin" />Connect on LinkedIn</a>
            <${ResumeButton} />
          </div>
        </div>
        <div className="cinfo">
          <dl>
            <dt>Email</dt><dd>${C.person.email}</dd>
            <dt>Location</dt><dd>${C.person.location}</dd>
            <dt>Open to</dt><dd>${C.contact.employment}</dd>
            <dt>Workplace</dt><dd>${C.contact.workplace}</dd>
          </dl>
          <div className="copyline"><button type="button" className="btn ghost small" onClick=${copy}>Copy email</button><span className="copied" role="status">${copied}</span></div>
        </div>
      </div>
    </section>`;
  }

  /* ---------- footer ---------- */
  const Footer = () => html`<footer className="site">
    <div className="container">
      <span>${C.person.name} · QA Engineer · © ${new Date().getFullYear()}</span>
      <nav aria-label="Footer">
        <a href=${C.person.linkedin}>LinkedIn</a>
        <a href=${mailto}>Email</a>
        ${hasResume ? html`<a href=${C.person.resumeUrl} download>Resume</a>` : html`<a href=${mailto + "?subject=Resume%20request"}>Request resume</a>`}
        <button type="button" className="linkbtn" onClick=${() => { window.scrollTo({ top: 0, behavior: "smooth" }); document.querySelector(".brand")?.focus(); }}>Back to top ↑</button>
      </nav>
    </div>
  </footer>`;

  const App = () => html`<${React.Fragment}>
    <${Nav} />
    <main id="main">
      <${Hero} /><${Metrics} /><${CaseStudies} /><${Experience} /><${About} /><${Skills} /><${Approach} /><${Demo} /><${Education} /><${Contact} />
    </main>
    <${Footer} />
  <//>`;

  try {
    ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
  } catch (err) {
    document.getElementById("root").innerHTML = '<div class="container" style="padding:40px 0"><p>Something went wrong loading this page. Please visit <a href="https://www.linkedin.com/in/gopi-kosuri-qa">LinkedIn</a>.</p></div>';
    console.error(err);
  }
})();
