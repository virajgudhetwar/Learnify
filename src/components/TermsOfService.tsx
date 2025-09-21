import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, FileText, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TermsOfService = () => {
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
          Terms of Service
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Please read these terms carefully before using our learning platform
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

      {/* Terms Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-4xl rounded-xl bg-card p-8 shadow-sm">
          <div className="prose prose-sm max-w-none text-muted-foreground sm:prose-base">
            <div className="mb-8 flex items-center gap-4">
              <FileText className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">1. Acceptance of Terms</h2>
            </div>
            <p className="mb-6">
              By accessing or using the Learn & Play platform ("Service"), you agree to be bound by these Terms of Service ("Terms"). 
              If you disagree with any part of the terms, you may not access the Service.
            </p>

            <div className="mb-8 flex items-center gap-4">
              <Lock className="h-8 w-8 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">2. User Accounts</h2>
            </div>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>You must be at least 13 years old to use this Service</li>
              <li>You are responsible for maintaining the confidentiality of your account</li>
              <li>You are responsible for all activities that occur under your account</li>
              <li>We reserve the right to terminate accounts for violations of these terms</li>
            </ul>

            <h3 className="mb-4 text-xl font-bold text-foreground">3. Content Ownership</h3>
            <p className="mb-6">
              Users retain ownership of any content they upload to the Service. By uploading content, you grant us a worldwide, 
              non-exclusive license to use, reproduce, modify, and display the content solely for the purpose of providing the Service.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">4. AI-Generated Content</h3>
            <p className="mb-6">
              Our platform uses artificial intelligence to generate learning materials. While we strive for accuracy, we cannot guarantee 
              that all generated content will be error-free. Users should verify important information independently.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">5. Prohibited Uses</h3>
            <p className="mb-4">You may not use the Service to:</p>
            <ul className="mb-6 list-disc space-y-2 pl-6">
              <li>Violate any laws or regulations</li>
              <li>Infringe on intellectual property rights</li>
              <li>Upload harmful or malicious content</li>
              <li>Attempt to disrupt or overload the Service</li>
              <li>Use automated systems to access the Service beyond reasonable limits</li>
            </ul>

            <h3 className="mb-4 text-xl font-bold text-foreground">6. Privacy</h3>
            <p className="mb-6">
              Your use of the Service is subject to our Privacy Policy, which explains how we collect, use, and protect your information.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">7. Modifications to Service</h3>
            <p className="mb-6">
              We reserve the right to modify or discontinue the Service at any time without notice. We shall not be liable to you or any 
              third party for any modification, suspension, or discontinuance of the Service.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">8. Limitation of Liability</h3>
            <p className="mb-6">
              To the maximum extent permitted by law, Learn & Play shall not be liable for any indirect, incidental, special, consequential, 
              or punitive damages resulting from your access to or use of the Service.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">9. Changes to Terms</h3>
            <p className="mb-6">
              We may revise these Terms at any time. By continuing to use the Service after revisions become effective, you agree to be bound 
              by the updated terms.
            </p>

            <h3 className="mb-4 text-xl font-bold text-foreground">10. Governing Law</h3>
            <p className="mb-6">
              These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, without regard to its 
              conflict of law provisions.
            </p>

            <div className="rounded-lg bg-primary/10 p-6">
              <h3 className="mb-2 text-lg font-bold text-foreground">Contact Us</h3>
              <p>
                If you have any questions about these Terms, please contact us at{' '}
                <a href="mailto:legal@learngame.com" className="text-primary hover:underline">
                  legal@learngame.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="mb-4 text-3xl font-bold text-foreground">Ready to Start Learning?</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Join thousands of learners who are already experiencing the future of education.
        </p>
        <Button 
          onClick={() => navigate('/topics')}
          className="gap-2 px-8 py-6 text-lg"
        >
          Browse Topics
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default TermsOfService;