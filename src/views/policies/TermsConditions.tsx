import {
  CheckCircle2,
  FileText,
  ShieldCheck,
  Info,
  AlertTriangle,
  Scale,
  Lock,
} from 'lucide-react';
import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

const SECTIONS: PolicySection[] = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    icon: CheckCircle2,
    content: [
      'By accessing or using the Ananya Tax Co website, client portal, or professional services, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.',
      'These terms apply to all individual, family, and business clients engaging Ananya Tax Co for bookkeeping, payroll, tax preparation, filing, or advisory support.',
      'We reserve the right to update these terms at any time. Continued use of our services after updates constitutes acceptance of the revised terms.',
    ],
  },
  {
    id: 'services',
    title: '2. Description of Services',
    icon: FileText,
    content: [
      'Ananya Tax Co provides professional U.S. tax preparation, e-filing, tax planning, bookkeeping, payroll processing, FBAR/FATCA compliance, ITIN assistance, extension filing, and business entity tax support.',
      'We act as a tax, accounting, and payroll service provider and do not provide legal representation in court or registered investment advice unless explicitly engaged in writing.',
      'All tax returns and financial reports are prepared based on information furnished by you. You remain responsible for the accuracy and completeness of submitted records.',
    ],
  },
  {
    id: 'user-responsibilities',
    title: '3. Client Responsibilities',
    icon: ShieldCheck,
    content: [
      'Provide truthful, accurate, and complete financial and personal information for all filings. Omitting or misstating information may result in IRS penalties, interest, or legal consequences.',
      'Carefully review your draft tax returns and financial statements before authorizing electronic filing or signing.',
      'Keep your Client Portal credentials confidential and notify us immediately if you suspect unauthorized account activity.',
      'Submit requested documents promptly ahead of applicable federal and state filing deadlines.',
    ],
  },
  {
    id: 'fees',
    title: '4. Fees and Payment',
    icon: Info,
    content: [
      'Service fees are communicated transparently prior to beginning work and vary based on filing complexity, entity structure, and scope of services.',
      'Payments are due per the agreed schedule. Additional work outside the original engagement scope will be quoted and approved before billing.',
      'Once tax preparation or accounting work has commenced, fees are generally non-refundable except where required by law or explicitly agreed in writing.',
    ],
  },
  {
    id: 'accuracy',
    title: '5. Accuracy and Filing Outcomes',
    icon: CheckCircle2,
    content: [
      'While we work diligently to maximize eligible deductions and credits, Ananya Tax Co cannot guarantee specific refund amounts, audit immunity, or tax outcomes.',
      'We prepare returns in accordance with applicable federal and state tax laws based on the documents you supply.',
      'We are not responsible for penalties or interest arising from inaccurate, incomplete, or late documentation provided by the client.',
    ],
  },
  {
    id: 'deadlines',
    title: '6. Deadlines and Extensions',
    icon: AlertTriangle,
    content: [
      'You are responsible for meeting statutory filing deadlines. We make reasonable efforts to file timely returns when complete documentation is received prior to cutoff dates.',
      'If documentation is incomplete close to a deadline, we may recommend filing an extension (e.g., Form 4868). An extension extends the time to file, not the time to pay taxes owed.',
    ],
  },
  {
    id: 'confidentiality',
    title: '7. Confidentiality & Data Handling',
    icon: Lock,
    content: [
      'We safeguard client information in accordance with our Privacy Policy, GLBA Privacy Notice, and IRS data protection standards.',
      'Client documents uploaded through the portal are accessible only to authorized personnel assigned to your engagement.',
    ],
  },
  {
    id: 'liability',
    title: '8. Limitation of Liability & Governing Law',
    icon: Scale,
    content: [
      'To the fullest extent permitted by law, Ananya Tax Co’s total liability for any claim relating to our services shall not exceed the fees paid by you for the specific engagement giving rise to the claim.',
      'These Terms and Conditions are governed by the laws of the State of Alabama and applicable U.S. federal law.',
    ],
  },
];

export default function TermsConditions() {
  return (
    <PolicyLayout
      badge="Service Agreement"
      title="Terms & Conditions"
      subtitle="Review the terms governing your use of Ananya Tax Co’s website, client portal, bookkeeping, payroll, and tax filing services."
      sections={SECTIONS}
    />
  );
}
