import Image from "next/image";
import Link from "next/link";
import { ProjectCard } from "../components/projects/BentoProjects";
import Icon from "../components/Icon";
import HeroHeadline from "../components/HeroHeadline";
import OrganizationLogo from "../components/OrganizationLogo";
import ResearchMethods from "../components/ResearchMethods";
import { RESEARCH } from "../data/research";
import { PROJECTS } from "../data/projects";

const affiliations = [
  { id: "technion-phd", label: "Doctoral Research", href: "/research#technion-phd" },
  { id: "cz-biohub", label: "Research Associate", href: "/research#cz-biohub" },
  { id: "internships", label: "Research Internships", href: "/research#internships" },
  { id: "ucsc-ms", label: "BS & MS Degrees", href: "/about#education" },
];

const selectedProjects = ["nfl_predictor", "SongAnalyzer"].map(name => PROJECTS.find(project => project.name === name));

export default function Home() {
  return (
    <div className="page-shell home-shell">
      <section className="hero" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="hero-status"><span aria-hidden="true" />Second-year PhD student · Technion</p>
          <HeroHeadline />
          <p className="hero-discipline">Biomolecular Engineer &amp; Bioinformatician</p>
          <p className="lead">
            I study immunometabolism and aging in the Ron-Harel Lab. I combine experimental immunology with computational analysis of microscopy and single-cell data.
          </p>
          <div className="hero-actions">
            <Link href="/research" className="button">Explore My Research <Icon /></Link>
            <Link href="/contact" className="button button-secondary"><Icon name="mail" /> Get in Touch</Link>
          </div>
        </div>
        <figure className="hero-portrait">
          <Image src="/portraits/roni-altshuler-profile.webp" alt="Portrait of Roni Altshuler wearing a cream sweater against a gray background" width={1122} height={1402} unoptimized priority />
          <figcaption><Icon name="pin" size={15} /> Ron-Harel Lab, Technion, Israel</figcaption>
        </figure>
      </section>

      <section className="affiliations-section" aria-label="Research and Education">
        <p className="eyebrow">Research & Education</p>
        <div className="affiliations">
          {affiliations.map(({ id, label, href }) => {
            const entry = RESEARCH.find(item => item.id === id);
            return (
              <Link className="affiliation" href={href} key={id}>
                <OrganizationLogo entry={entry} className="affiliation-logo" />
                <span>{label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="home-section" aria-labelledby="selected-work">
        <div className="section-heading">
          <div><p className="eyebrow">Experimental Biology & Computation</p><h2 id="selected-work">Research in Focus</h2></div>
          <Link href="/research" className="text-link">Research & Experience <Icon /></Link>
        </div>
        <article className="current-research" aria-labelledby="current-research-title">
          <div className="research-copy">
            <div className="research-affiliation">
              <OrganizationLogo entry={RESEARCH.find(entry => entry.id === "technion-phd")} className="work-logo" />
              <p className="eyebrow">Current PhD Research</p>
            </div>
            <h3 id="current-research-title">Immunometabolism &amp; Aging</h3>
            <p>My doctoral work focuses on lymph node stromal biology in mouse models. I design experimental workflows and bring microscopy and molecular data together through reproducible quantitative analysis.</p>
            <Link href="/research#technion-phd" className="text-link">Doctoral Research <Icon /></Link>
          </div>
          <ResearchMethods />
        </article>
        <div className="content-grid research-highlights">
          <article className="work-card">
            <OrganizationLogo entry={RESEARCH.find(entry => entry.id === "cz-biohub")} className="work-logo" />
            <p className="eyebrow">Chan Zuckerberg Biohub</p>
            <h3>Cell Segmentation</h3>
            <p>I developed Cellpose models and training datasets to identify cells in zebrafish embryo images collected with MERFISH.</p>
            <Link href="/research#cz-biohub" className="text-link">Biohub Research <Icon /></Link>
          </article>
          <article className="work-card">
            <OrganizationLogo entry={RESEARCH.find(entry => entry.id === "ucsc-genomics")} className="work-logo" />
            <p className="eyebrow">UC Santa Cruz</p>
            <h3>Spatial Transcriptomics</h3>
            <p>For my master&apos;s research, I combined cell segmentation and spatial analysis to study gene expression in a human breast cancer model.</p>
            <Link href="/research#ucsc-genomics" className="text-link">Master’s Research <Icon /></Link>
          </article>
        </div>
      </section>

      <section className="home-section" aria-labelledby="software">
        <div className="section-heading">
          <div><p className="eyebrow">Models, Data & Applications</p><h2 id="software">Selected Software</h2></div>
          <Link href="/projects" className="text-link">All Projects <Icon /></Link>
        </div>
        <div className="selected-projects">
          {selectedProjects.map(project => <ProjectCard project={project} key={project.name} featured />)}
        </div>
      </section>

      <section className="home-note" aria-labelledby="personal">
        <div><h2 id="personal">Outside of Research</h2></div>
        <div>
          <p>I’m a huge soccer fan. I love playing as much as I love watching. I also love going to the gym, spending time at the beach, hiking and trying new coffee shops.</p>
          <Link href="/about" className="text-link">About Me <Icon /></Link>
        </div>
      </section>

      <section className="home-contact" aria-labelledby="home-contact-heading">
        <div><p className="eyebrow">Research, Collaboration & Opportunities</p><h2 id="home-contact-heading">Let&apos;s Connect</h2></div>
        <Link href="/contact" className="button">Get in Touch <Icon /></Link>
      </section>
    </div>
  );
}
