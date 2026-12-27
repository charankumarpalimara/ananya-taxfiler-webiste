import {
  Info,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Eye,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

const SECTIONS: PolicySection[] = [
  {
    id: 'introduction',
    title: '1. Introduction',
    icon: Info,
    content: [
      'Ananya Tax Co ("we," "our," or "us") is committed to protecting your privacy and safeguarding your personal and financial information. This Privacy Policy explains how we collect, use, disclose, and protect your data when you use our website, client portal, bookkeeping, payroll, and tax preparation services.',
      'By accessing or using Ananya Tax Co services, you consent to the data practices described in this policy. If you do not agree with this policy, please discontinue use of our services.',
      'We may update this Privacy Policy periodically. Any material changes will be posted on this page with an updated "Last Updated" date.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    icon: FileCheck,
    content: [
      'Personal Information: Name, address, phone number, email address, Social Security Number (SSN), Individual Taxpayer Identification Number (ITIN), date of birth, and government-issued ID details required for tax filing.',
      'Financial & Tax Information: W-2s, 1099s, K-1s, bank statements, investment records, business profit-and-loss statements, filing status, dependents, deductions, credits, and prior-year tax returns.',
      'Account & Usage Data: Portal login credentials, IP address, browser type, device information, and communication history including consultation requests, emails, and support messages.',
    ],
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    icon: CheckCircle2,
    content: [
      'Tax Preparation & Compliance: To prepare, review, and file federal, state, and local tax returns with the IRS and relevant tax authorities.',
      'Service Delivery: To provide bookkeeping, payroll, advisory, client portal access, and responsive customer support.',
      'Communication: To share filing status updates, document requests, appointment reminders, and important tax deadline notices.',
      'Security & Fraud Prevention: To verify client identity, protect accounts against unauthorized access, and meet legal and anti-money laundering obligations.',
    ],
  },
  {
    id: 'information-sharing',
    title: '4. Information Sharing and Disclosure',
    icon: AlertTriangle,
    content: [
      'Tax Authorities: We transmit tax returns and supporting schedules to the IRS, state departments of revenue, and authorized filing agencies as required.',
      'Trusted Service Providers: We may share limited information with cloud hosting, secure document storage, email, and payment providers under strict confidentiality agreements.',
      'Legal Requirements: We disclose data only when required by law, subpoena, court order, or government regulation, or to protect client safety and legal rights.',
      'We do not sell, rent, or trade your personal or tax information to third parties for their marketing purposes.',
    ],
  },
  {
    id: 'data-security',
    title: '5. Data Security',
    icon: Lock,
    content: [
      'We protect sensitive client data using SSL/TLS encryption in transit and AES-256 encryption at rest across secure infrastructure.',
      'Access is strictly role-based and limited to authorized tax professionals and staff bound by confidentiality obligations.',
      'While no internet transmission is 100% immune to risk, we continuously audit and strengthen our safeguards to protect your information.',
    ],
  },
  {
    id: 'your-rights',
    title: '6. Your Privacy Rights',
    icon: UserCheck,
    content: [
      'You may request access to, correction of, or updates to your personal information through the Client Portal or by contacting info@ananyataxco.com.',
      'Where permitted by IRS retention rules and applicable law, you may request deletion of non-essential account information.',
      'We retain tax records only as long as required to fulfill IRS regulations (typically up to 7 years), resolve disputes, and meet statutory obligations.',
    ],
  },
  {
    id: 'cookies',
    title: '7. Cookies & Tracking',
    icon: Eye,
    content: [
      'We use essential cookies to maintain secure login sessions, remember preferences, and improve website reliability.',
      'You may manage cookie settings through your browser at any time, though disabling essential cookies may affect client portal functionality.',
    ],
  },
  {
    id: 'compliance',
    title: '8. Regulatory Compliance',
    icon: ShieldCheck,
    content: [
      'Ananya Tax Co adheres to applicable federal and state privacy standards, including the Gramm-Leach-Bliley Act (GLBA), IRS Publication 4557 safeguarding requirements, and CCPA rights where applicable.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      badge="Privacy & Data Protection"
      title="Privacy Policy"
      subtitle="Learn how Ananya Tax Co collects, uses, shares, and protects your personal, financial, and tax information."
      sections={SECTIONS}
    />
  );
}
