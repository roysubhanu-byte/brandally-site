import { JsonLd, breadcrumbSchema } from "@/components/v2/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "BrandAlly LLC terms and conditions for paid media and digital marketing services, including payment, delivery and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
    <JsonLd data={breadcrumbSchema([{ name: "Terms and Conditions", path: "/terms" }])} />
    <div className="prose prose-gray bg-white text-brand-text rounded-2xl max-w-3xl mx-4 md:mx-auto my-16 p-8 md:p-12">
      <h1 className="text-3xl font-bold text-[#1a1a2e] mb-2">Terms & Conditions</h1>
      <p className="text-sm text-gray-500 mb-8">Effective Date: March 24, 2026 · Last Updated: December 28, 2026</p>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">1. Introduction</h2>
        <p className="text-gray-700">
          These Terms and Conditions (&quot;Terms&quot;) govern your use of the marketing services provided by BrandAlly LLC (&quot;BrandAlly,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a Wyoming limited liability company. By purchasing or using our services, you agree to be bound by these Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">2. Company Information</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-700"><strong>BrandAlly LLC</strong></p>
          <p className="text-gray-700">30 N Gould St, Ste R</p>
          <p className="text-gray-700">Sheridan, WY 82801, United States</p>
          <p className="text-gray-700">Email: support@brandally.net</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">3. Services</h2>
        <p className="text-gray-700 mb-3">BrandAlly provides paid media and digital marketing services, including:</p>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li><strong>Paid Media &amp; Digital Marketing Services:</strong> Google Ads, Meta Ads, and LinkedIn Ads management, ad creative, landing pages and CRO, and conversion tracking and reporting, quoted per engagement after an audit.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">4. Payment Terms</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>All prices are listed in US Dollars (USD).</li>
          <li>Payment is processed securely via Stripe.</li>
          <li>Marketing service fees are due at the time of engagement unless otherwise agreed upon in writing.</li>
          <li>You agree to provide accurate and complete payment information.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">5. Delivery of Services</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Marketing services are delivered digitally. Timelines are communicated during the onboarding process.</li>
          <li>We do not sell or ship physical goods.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">6. Intellectual Property</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>All deliverables created as part of marketing services become the property of the client upon full payment.</li>
          <li>BrandAlly retains ownership of all proprietary tools, frameworks, and methodologies used in delivering services.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">7. Client Responsibilities</h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Provide accurate information and timely feedback required for service delivery.</li>
          <li>Maintain the confidentiality of any account credentials provided.</li>
          <li>Use our services in compliance with all applicable laws.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">8. Limitation of Liability</h2>
        <p className="text-gray-700 mb-3">
          To the maximum extent permitted by law, BrandAlly LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenue, whether incurred directly or indirectly, arising from your use of our services.
        </p>
        <p className="text-gray-700">
          Our total liability for any claim arising out of these Terms shall not exceed the amount you paid to BrandAlly for the specific service giving rise to the claim.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">9. Refunds and Cancellations</h2>
        <p className="text-gray-700">
          Engagements are month-to-month with no long-term lock-in. Any notice period, cancellation, or refund terms are governed by the written agreement or proposal for your engagement.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">10. Privacy</h2>
        <p className="text-gray-700">
          We respect your privacy. Any personal information collected is used solely for the purpose of delivering our services. We do not sell or share your personal information with third parties except as required to deliver our services or as required by law. See our full <a href="/privacy" className="text-[#e94560] hover:underline">Privacy Policy</a>.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">11. Modifications to Terms</h2>
        <p className="text-gray-700">
          BrandAlly reserves the right to update these Terms at any time. Changes will be posted on this page with an updated &quot;Last Updated&quot; date. Continued use of our services after changes constitutes acceptance of the revised Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">12. Governing Law</h2>
        <p className="text-gray-700">
          These Terms shall be governed by and construed in accordance with the laws of the State of Wyoming, without regard to its conflict of law provisions.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-[#1a1a2e] mb-3">13. Dispute Resolution</h2>
        <p className="text-gray-700">
          Any disputes arising from these Terms shall first be attempted to be resolved through good-faith negotiation. If unresolved, disputes shall be settled through binding arbitration in the State of Wyoming.
        </p>
      </section>

      <div className="bg-[#1a1a2e] text-white p-6 rounded-lg">
        <h3 className="font-semibold mb-2">14. Contact</h3>
        <p>Email: support@brandally.net</p>
        <p>BrandAlly LLC, 30 N Gould St, Ste R, Sheridan, WY 82801</p>
      </div>
    </div>
    </>
  );
}
