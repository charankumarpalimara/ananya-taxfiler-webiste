import {
  ShieldCheck,
  Lock,
  KeyRound,
  Server,
  Eye,
  UserCheck,
  AlertTriangle,
} from 'lucide-react';
import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

const SECTIONS: PolicySection[] = [
  {
    id: 'commitment',
    title: '1. Our Security Commitment',
    icon: ShieldCheck,
    content: [
      'Ananya Tax Co protects sensitive tax, payroll, and accounting data with layered physical, technical, and administrative security controls.',
      'Our practices align with industry standards, the Gramm-Leach-Bliley Act (GLBA), CCPA, and IRS data safeguarding requirements for tax preparers.',
    ],
  },
  {
    id: 'encryption',
    title: '2. Data Encryption',
    icon: Lock,
    content: [
      'All data transmitted between your browser and our platform is encrypted using SSL/TLS protocols.',
      'Stored documents and sensitive fields are protected with AES-256 encryption at rest, and passwords are stored using salted bcrypt hashing.',
    ],
  },
  {
    id: 'access-controls',
    title: '3. Access Controls & Authentication',
    icon: KeyRound,
    content: [
      'Role-based access control (RBAC) ensures staff only access client records required for their assigned responsibilities.',
      'Every employee and contractor signs strict confidentiality agreements and follows least-privilege access policies.',
    ],
  },
  {
    id: 'infrastructure',
    title: '4. Secure Cloud Infrastructure',
    icon: Server,
    content: [
      'Our services run on hardened cloud infrastructure with firewall protection, network isolation, regular OS patching, and automated backups.',
      'Production environments are separated from development and monitored for availability and unauthorized access attempts.',
    ],
  },
  {
    id: 'monitoring',
    title: '5. Monitoring & Incident Response',
    icon: Eye,
    content: [
      'We monitor system access logs continuously and maintain an incident response plan to investigate and remediate potential threats promptly.',
      'In the unlikely event of a security incident affecting client data, we will notify impacted clients and regulators within statutory timelines.',
    ],
  },
  {
    id: 'data-protection',
    title: '6. Data Minimization & Retention',
    icon: UserCheck,
    content: [
      'We collect only the records necessary to deliver accounting, payroll, and tax filing services.',
      'Files are securely archived in accordance with IRS record-retention standards and deleted safely once retention periods conclude.',
    ],
  },
  {
    id: 'reporting',
    title: '7. Report a Security Concern',
    icon: AlertTriangle,
    content: [
      'If you discover a potential vulnerability or suspect unauthorized activity on your account, contact us immediately at info@ananyataxco.com or +1 (334) 840-4241.',
    ],
  },
];

export default function SecurityPolicy() {
  return (
    <PolicyLayout
      badge="IRS & Bank-Grade Security"
      title="Security Policy"
      subtitle="How Ananya Tax Co safeguards your tax documents, payroll data, and client portal account with multi-layered security."
      sections={SECTIONS}
    />
  );
}
