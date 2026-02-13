import { Shield, Lock, ShieldCheck, FileCheck, Eye, Server } from 'lucide-react';

const CERTIFICATIONS = [
  {
    icon: Shield,
    title: 'FERPA Compliant',
    description:
      'Full compliance with the Family Educational Rights and Privacy Act. All student records are protected.',
  },
  {
    icon: Lock,
    title: 'SOC 2 Type II',
    description:
      'Annual SOC 2 audits verify our security controls for data protection, availability, and confidentiality.',
  },
  {
    icon: ShieldCheck,
    title: 'COPPA Safe',
    description:
      "Children's Online Privacy Protection Act compliance for all vendors serving students under 13.",
  },
  {
    icon: FileCheck,
    title: 'State Compliance',
    description:
      'Support for CA-AB1584, NY-ED2D, TX-SB820, and other state-specific student data privacy laws.',
  },
  {
    icon: Eye,
    title: 'Privacy Gateway',
    description:
      'All student PII is tokenized at the edge before reaching vendor systems. Zero-knowledge architecture.',
  },
  {
    icon: Server,
    title: 'Data Residency',
    description:
      'Student data stays within US boundaries. No offshore processing. Full audit trail for every access.',
  },
];

export default function TrustPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <h1 className="font-heading text-4xl font-bold text-foreground">
          Trust Center
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Security, privacy, and compliance are the foundation of SchoolDay.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title}
            className="rounded-xl border bg-card p-6 transition-shadow hover:shadow-md"
          >
            <cert.icon className="mb-4 h-8 w-8 text-primary" />
            <h3 className="font-heading text-lg font-semibold text-foreground">
              {cert.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {cert.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-xl border bg-primary/5 p-8 text-center">
        <h2 className="font-heading text-2xl font-semibold text-foreground">
          Questions about our security?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Contact our security team at{' '}
          <a
            href="mailto:security@schoolday.app"
            className="text-primary underline-offset-4 hover:underline"
          >
            security@schoolday.app
          </a>
        </p>
      </div>
    </div>
  );
}
