import type { Metadata } from "next"

export const metadata: Metadata = { title: "Terms & Conditions" }

export default function Terms() {
  return (
    <article className="mx-auto max-w-3xl space-y-4 px-4 py-16 leading-relaxed">
      <h1 className="text-4xl font-semibold tracking-tight">Terms &amp; Conditions</h1>
      <p>Last updated: January 2025</p>
      <h2 className="pt-4 text-xl font-semibold">Acceptance of Terms</h2>
      <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
      <h2 className="pt-4 text-xl font-semibold">Educational Purpose</h2>
      <p>The information provided on this website and in our free guide is for educational purposes only and does not constitute legal advice. We are not attorneys, and this information should not be considered a substitute for professional legal counsel.</p>
      <h2 className="pt-4 text-xl font-semibold">No Attorney-Client Relationship</h2>
      <p>Use of this website and downloading our guide does not create an attorney-client relationship. For specific legal advice regarding your foreclosure situation, please consult with a qualified attorney licensed in Texas.</p>
      <h2 className="pt-4 text-xl font-semibold">Communication Consent</h2>
      <p>By providing your contact information, you expressly consent to receive communications from Official Home Solutions via phone, email, and SMS. Message frequency varies. Standard message and data rates may apply. You may opt out at any time by replying STOP to SMS messages or following unsubscribe instructions in emails.</p>
      <h2 className="pt-4 text-xl font-semibold">Disclaimer of Warranties</h2>
      <p>The information on this website is provided on an "as is" basis. We make no warranties, expressed or implied, and hereby disclaim all other warranties including implied warranties of merchantability, fitness for a particular purpose, or non-infringement.</p>
      <h2 className="pt-4 text-xl font-semibold">Limitation of Liability</h2>
      <p>In no event shall Official Home Solutions be liable for any damages including, without limitation, indirect or consequential damages, or any damages whatsoever arising from use or loss of use, data, or profits, arising out of or in connection with the use of this website.</p>
      <h2 className="pt-4 text-xl font-semibold">Governing Law</h2>
      <p>These terms and conditions are governed by and construed in accordance with the laws of Texas, and you irrevocably submit to the exclusive jurisdiction of the courts in that state or location.</p>
      <h2 className="pt-4 text-xl font-semibold">Contact Information</h2>
      <p>If you have any questions about these Terms &amp; Conditions, please contact us at:</p>
      <p>Email: support@homerescuetx.com</p>
      <p>Phone: (469) 509-3031</p>
      <p>Address: 325 N Saint Paul St Suite 3100, Dallas, TX 75201</p>
    </article>
  )
}
