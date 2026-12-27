import {
  Info,
  FileText,
  AlertTriangle,
  Lock,
  UserCheck,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

const SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: '1. Introduction to GLBA',
    icon: Info,
    content: [
      'Ananya Tax Co is committed to protecting the privacy and security of your nonpublic personal information (NPI) in compliance with the Gramm-Leach-Bliley Act (GLBA) and applicable federal and state privacy laws.',
      'Under the GLBA, tax preparation and financial service providers must clearly inform clients about information-sharing practices and maintain strict safeguards for sensitive personal and financial records.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Categories of Information We Collect',
    icon: FileText,
    content: [
      'Personal Identifiers: Name, mailing address, email, phone number, SSN/ITIN, date of birth, and identity verification documents.',
      'Financial & Tax Records: W-2, 1099, K-1 forms, bank account and routing details for direct deposit, investment statements, business ledgers, and prior-year returns.',
      'Transaction & Portal History: Service invoices, payment status, filing history, and communications with your assigned tax specialist.',
    ],
  },
  {
    id: 'information-sharing',
    title: '3. Information Sharing Practices',
    icon: AlertTriangle,
    content: [
      'We do not sell, rent, or trade your nonpublic personal information to non-affiliated third parties for marketing purposes.',
      'We disclose NPI only as necessary to prepare and e-file returns with the IRS and state agencies, process client payments, maintain secure cloud infrastructure under confidentiality agreements, or comply with valid legal obligations.',
    ],
  },
  {
    id: 'safeguards',
    title: '4. Safeguards to Protect Your Information',
    icon: Lock,
    content: [
      'Technical Safeguards: SSL/TLS encryption for data in transit, AES-256 encryption at rest, hashed passwords, and role-based access controls.',
      'Administrative Safeguards: Employee confidentiality agreements, background checks, least-privilege access reviews, and ongoing security awareness training.',
      'Physical & Operational Safeguards: Secure cloud hosting facilities with continuous monitoring and regular encrypted backups.',
    ],
  },
  {
    id: 'opt-out',
    title: '5. Your Right to Opt-Out',
    icon: UserCheck,
    content: [
      'Under the GLBA, you may opt out of any non-essential sharing of nonpublic personal information with non-affiliated third parties where permitted by law.',
      'To exercise your opt-out right, email info@ananyataxco.com or call +1 (334) 840-4241. Opt-out requests are typically processed within 30 days.',
    ],
  },
  {
    id: 'former-customers',
    title: '6. Protection of Former Clients',
    icon: ShieldCheck,
    content: [
      'We apply the exact same privacy protections and safeguarding standards to former clients as we do to active clients.',
      'Information is retained strictly to satisfy IRS and regulatory retention periods and is never sold or disclosed for marketing after your engagement concludes.',
    ],
  },
  {
    id: 'updates',
    title: '7. Notice Updates & Retention',
    icon: Clock,
    content: [
      'We typically retain tax preparation files for up to seven (7) years in compliance with IRS recommendations and statutory requirements, after which records are securely deleted.',
      'Any material updates to this GLBA Privacy Notice will be published on this page.',
    ],
  },
];

export default function GLBAPolicy() {
  return (
    <PolicyLayout
      badge="Federal Financial Privacy"
      title="GLBA Privacy Notice"
      subtitle="Our Gramm-Leach-Bliley Act notice explaining how Ananya Tax Co safeguards your nonpublic personal financial information."
      sections={SECTIONS}
    />
  );
}
