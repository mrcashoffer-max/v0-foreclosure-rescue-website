import type { Metadata } from "next"

export const metadata: Metadata = { title: "Privacy Policy" }

export default function PrivacyPolicy() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 leading-relaxed">
      <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
      <p>Last updated: January 2025</p>
      <h2 className="pt-4 text-xl font-semibold">Information We Collect</h2>
      <p>We collect information you provide directly to us, such as when you fill out our contact form, request our free guide, or communicate with us. This may include your name, email address, phone number, and property address.</p>
      <h2 className="pt-4 text-xl font-semibold">How We Use Your Information</h2>
      <p>We use the information we collect to:</p>
      <ul className="list-disc space-y-1 pl-6">
        <li>Provide you with the requested foreclosure prevention guide</li>
        <li>Communicate with you about foreclosure prevention options</li>
        <li>Send you relevant information about our services</li>
        <li>Respond to your inquiries and provide customer support</li>
      </ul>
      <h2 className="pt-4 text-xl font-semibold">Information Sharing</h2>
      <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this privacy policy. We may share your information with trusted service providers who assist us in operating our website and conducting our business.</p>
      <h2 className="pt-4 text-xl font-semibold">Communication Preferences</h2>
      <p>By providing your contact information, you consent to receive communications from us via email, phone, or SMS. You can opt out of these communications at any time by following the unsubscribe instructions provided in our messages or by contacting us directly.</p>
      <h2 className="pt-4 text-xl font-semibold">Data Security</h2>
      <p>We implement appropriate security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
      <h2 className="pt-4 text-xl font-semibold">Contact Us</h2>
      <p>If you have any questions about this Privacy Policy, please contact us at:</p>
      <p>Email: support@homerescuetx.com</p>
      <p>Phone: (469) 509-3031</p>
      <p>Address: 325 N Saint Paul St Suite 3100, Dallas, TX 75201</p>
    </article>
  )
}
