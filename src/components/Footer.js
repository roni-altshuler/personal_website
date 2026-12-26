import ExternalLink from "./ExternalLink";
import Icon from "./Icon";
import Link from "next/link";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "../data/site";
export default function Footer() {
  return <footer className="site-footer"><div className="footer-inner">
    <div><Link href="/" className="wordmark">Roni Altshuler</Link><p>Biomolecular Engineering & Bioinformatics</p></div>
    <nav aria-label="Social links">
      <ExternalLink href={GITHUB_URL}>GitHub <Icon name="external" size={14} /></ExternalLink>
      <ExternalLink href={LINKEDIN_URL}>LinkedIn <Icon name="external" size={14} /></ExternalLink>
      <a href={`mailto:${EMAIL}`}>Email <Icon name="mail" size={14} /></a>
    </nav>
    <p className="copyright">© {new Date().getFullYear()} Ron Oshri Altshuler</p>
  </div></footer>;
}
