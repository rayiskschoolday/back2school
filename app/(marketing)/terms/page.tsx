export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-heading text-4xl font-bold text-foreground">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated: February 2026
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Platform Usage
          </h2>
          <p className="mt-3">
            SchoolDay provides a platform for ed-tech vendors to integrate with
            school districts in a privacy-compliant manner. By using SchoolDay,
            you agree to these terms and our Privacy Policy.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Vendor Obligations
          </h2>
          <p className="mt-3">
            Vendors using SchoolDay must comply with all applicable student data
            privacy laws including FERPA, COPPA, and state-specific regulations.
            Vendors must accurately represent their data practices during the
            privacy assessment process.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            District Obligations
          </h2>
          <p className="mt-3">
            Districts are responsible for configuring their compliance
            requirements and managing vendor approvals within their
            jurisdictional guidelines.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Contact
          </h2>
          <p className="mt-3">
            For questions about these terms, contact{' '}
            <a
              href="mailto:legal@schoolday.app"
              className="text-primary underline-offset-4 hover:underline"
            >
              legal@schoolday.app
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
