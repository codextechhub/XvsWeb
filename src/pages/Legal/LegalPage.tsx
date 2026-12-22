import PageLayout from "../../components/PageLayout";
import { COMPANY } from "../../components/navigation";
import { usePageMeta } from "../../pageTitles";
import PrivacyPolicy from "./PrivacyPolicy";
import TermsOfUse from "./TermsOfUse";

/**
 * Privacy policy and Terms of use.
 * Each document's text lives in its own component (PrivacyPolicy, TermsOfUse);
 * this page supplies the heading and the version line around it.
 */
const DOCUMENTS = {
  privacy: { title: "Privacy policy" },
  terms: { title: "Terms of use" },
};

const LEADS = {
  privacy: "Version 1, effective 12 November 2026; updated 13 November 2026.",
  terms: "Version 1, effective 24 November 2026.",
};

export default function LegalPage({ kind }: { kind: keyof typeof DOCUMENTS }) {
  usePageMeta(kind);
  const { title } = DOCUMENTS[kind];

  return (
    <PageLayout className="legal">
      <section className="container" style={{ maxWidth: 760, padding: "clamp(64px, 9vw, 120px) var(--gutter)" }}>
        <p className="eyebrow">{COMPANY.name}</p>
        <h1 style={{ margin: "16px 0 20px", fontSize: "clamp(40px, 5vw, 60px)" }}>{title}</h1>
        <p className="lead" style={{ marginBottom: 28 }}>
          {LEADS[kind]}
        </p>
        {kind === "privacy" ? <PrivacyPolicy /> : <TermsOfUse />}
      </section>
    </PageLayout>
  );
}
