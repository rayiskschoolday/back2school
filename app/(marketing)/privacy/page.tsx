export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-heading text-4xl font-bold text-foreground">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated: February 2026
      </p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Our Commitment
          </h2>
          <p className="mt-3">
            SchoolDay is built on the principle that student privacy is
            non-negotiable. We are FERPA compliant, COPPA certified, and SOC 2
            audited. Every integration is designed to minimize data exposure
            while maximizing educational value.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Three-Tier Privacy Model
          </h2>
          <ul className="mt-3 space-y-2">
            <li>
              <strong className="text-foreground">Privacy-Safe (80% of vendors):</strong>{' '}
              Zero PII access. All student data is tokenized. Auto-approved in minutes.
            </li>
            <li>
              <strong className="text-foreground">Selective (15%):</strong>{' '}
              First name only. Manual district approval in 1-2 weeks.
            </li>
            <li>
              <strong className="text-foreground">Full Access (5%):</strong>{' '}
              Full PII with explicit district + parent consent. Manual approval in 4-6 weeks.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Data Handling
          </h2>
          <p className="mt-3">
            Student personally identifiable information (PII) is tokenized using
            our Privacy Gateway. Tokens are one-way hashed and cannot be reversed
            without authorized access. Email addresses are relayed through
            privacy-safe relay addresses. Phone numbers are masked.
          </p>
        </section>

        <section>
          <h2 className="font-heading text-xl font-semibold text-foreground">
            Contact
          </h2>
          <p className="mt-3">
            For privacy inquiries, contact us at{' '}
            <a
              href="mailto:privacy@schoolday.app"
              className="text-primary underline-offset-4 hover:underline"
            >
              privacy@schoolday.app
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
