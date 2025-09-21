import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Lock, Database, User, Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-b from-primary/5 to-background">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20 text-center">
        <div className="mb-6 inline-flex items-center rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          <Shield className="mr-2 h-4 w-4" />
          Last Updated: June 2023
        </div>
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Privacy Policy
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          How we collect, use, and protect your personal information
        </p>
        <Button 
          onClick={() => navigate('/')}
          variant="outline"
          className="gap-2 px-8 py-6 text-lg"
        >
          Back to Home
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Policy Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl rounded-xl bg-card p-8 shadow-sm">
          <div className="prose prose-sm max-w-none text-muted-foreground sm:prose-base">
            <div className="mb-8 flex items-center gap-4">
              <Lock className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">1. Information We Collect</h2>
            </div>
            <p className="mb-6">
              We collect information to provide better services to our users. The types of information we collect include:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>
                <strong>Account Information:</strong> When you create an account, we collect your name, email address, 
                and other registration details.
              </li>
              <li>
                <strong>Content You Provide:</strong> This includes learning materials you upload and any content you 
                create using our platform.
              </li>
              <li>
                <strong>Usage Data:</strong> We collect information about how you interact with our services, including 
                pages visited, features used, and time spent.
              </li>
              <li>
                <strong>Technical Information:</strong> This includes IP address, browser type, device information, and 
                operating system.
              </li>
            </ul>

            <div className="mb-8 flex items-center gap-4">
              <Database className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">2. How We Use Information</h2>
            </div>
            <p className="mb-4">We use the information we collect for the following purposes:</p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>To provide, maintain, and improve our services</li>
              <li>To personalize your learning experience</li>
              <li>To develop new features and functionality</li>
              <li>To communicate with you about updates and offers</li>
              <li>To ensure platform security and prevent fraud</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h3 className="mb-4 text-xl font-bold text-foreground">3. Information Sharing</h3>
            <p className="mb-6">
              We do not sell your personal information. We may share information in these limited circumstances:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>
                <strong>Service Providers:</strong> With vendors who help us operate our services (under strict confidentiality agreements)
              </li>
              <li>
                <strong>Legal Compliance:</strong> When required by law or to respond to legal process
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition
              </li>
              <li>
                <strong>Aggregated Data:</strong> Non-personally identifiable information may be shared for research or analytics
              </li>
            </ul>

            <h3 className="mb-4 text-xl font-bold text-foreground">4. Data Security</h3>
            <p className="mb-6">
              We implement appropriate technical and organizational measures to protect your personal information, including:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security audits and testing</li>
              <li>Access controls to restrict internal access to personal data</li>
              <li>Secure development practices</li>
            </ul>

            <h3 className="mb-4 text-xl font-bold text-foreground">5. Your Rights</h3>
            <p className="mb-6">
              Depending on your jurisdiction, you may have certain rights regarding your personal information:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>Right to access and receive a copy of your personal data</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to request deletion of your data</li>
              <li>Right to restrict or object to processing</li>
              <li>Right to data portability</li>
            </ul>
            <p className="mb-6">
              To exercise these rights, please contact us at the email below.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">6. Cookies and Tracking</h3>
            <p className="mb-6">
              We use cookies and similar technologies to:
            </p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>Authenticate users and maintain sessions</li>
              <li>Remember user preferences</li>
              <li>Analyze service performance</li>
              <li>Deliver personalized content</li>
            </ul>
            <p className="mb-6">
              You can control cookies through your browser settings, but disabling them may affect service functionality.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">7. Children's Privacy</h3>
            <p className="mb-6">
              Our service is not directed to children under 13. We do not knowingly collect personal information from children 
              under 13. If we learn we have collected such information, we will take steps to delete it promptly.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">8. International Data Transfers</h3>
            <p className="mb-6">
              Your information may be transferred to and maintained on computers located outside of your country, where data 
              protection laws may differ. We implement appropriate safeguards for such transfers.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">9. Changes to This Policy</h3>
            <p className="mb-6">
              We may update this Privacy Policy periodically. We will notify you of significant changes by posting the new 
              policy on our site and updating the "Last Updated" date.
            </p>

            <div className="rounded-lg bg-primary/10 p-6">
              <div className="flex items-center gap-4">
                <Mail className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="text-lg font-bold text-foreground">Contact Us</h3>
                  <p>
                    If you have questions about this Privacy Policy, please contact us at{' '}
                    <a href="mailto:privacy@learngame.com" className="text-primary hover:underline">
                      privacy@learngame.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-foreground">Have Questions About Your Data?</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          We're committed to protecting your privacy and being transparent about our practices.
        </p>
        <Button 
          onClick={() => navigate('/contact')}
          variant="outline"
          className="gap-2 px-8 py-6 text-lg"
        >
          Contact Our Privacy Team
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default PrivacyPolicy;