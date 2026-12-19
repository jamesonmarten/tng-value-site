import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/Chrome'
import { getSettings } from '@/lib/data'
import { gaId } from '@/components/Analytics'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How The Nicholson Group LLC handles information collected through this website.',
  alternates: { canonical: '/privacy' },
}

// DRAFT for The Nicholson Group's review. Not legal advice; have counsel review before launch.
const EFFECTIVE = 'December 2026'

export default async function Privacy() {
  const s = await getSettings()
  const firm = `${s.firmName} LLC`
  return (
    <>
      <PageHead label="Legal" title="Privacy Policy" intro={`Effective ${EFFECTIVE}`} />
      <section className="section legal">
        <div className="wrap">
          <div className="prose">
            <p>
              This policy explains what information {firm} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects through this website, how we use it, and the
              choices you have. It applies only to this website, not to information we receive in the course of an appraisal engagement, which is governed by
              our engagement agreement and professional obligations.
            </p>

            <h2>Information you give us</h2>
            <p>
              When you use our contact form, email us, or call us, we receive the details you choose to share, such as your name, email address, phone number,
              company, and a description of the property and the appraisal you need. Please do not send confidential documents or personal financial
              information through the website.
            </p>

            <h2>Information collected automatically</h2>
            <ul>
              <li>Our hosting provider records standard server logs (such as IP address, browser type, pages requested and the time of the request) to keep the site secure and running.</li>
              {gaId ? (
                <li>
                  We use Google Analytics to count visits and see which pages are useful. It sets cookies in your browser and does not store your full IP
                  address. You can block it with your browser&apos;s cookie settings or Google&apos;s opt-out add-on.
                </li>
              ) : (
                <li>We may use privacy-friendly analytics that count visits and pages viewed without advertising cookies.</li>
              )}
              <li>Our contact form uses a spam-protection service (Cloudflare Turnstile) that may process technical signals from your browser to tell people from bots.</li>
            </ul>

            <h2>Website assistant</h2>
            <p>
              If an &ldquo;Ask us&rdquo; assistant is shown on the site, the questions you type are sent to an artificial intelligence service provider to
              generate an automated answer from this website&apos;s content. Answers are informational only. Please don&apos;t enter personal, financial or
              confidential information.
            </p>

            <h2>How we use information</h2>
            <ul>
              <li>To respond to your inquiry, prepare a fee quote, and communicate with you about our services.</li>
              <li>To operate, secure and improve the website.</li>
              <li>To comply with law and professional standards.</li>
            </ul>
            <p>We do not sell your personal information, and we do not use it for third-party advertising.</p>

            <h2>Sharing</h2>
            <p>
              We share information only with service providers that help us run the website and handle email (for example, web hosting, form delivery and spam
              protection, and the content service that stores website inquiries), when required by law, or to protect our rights. These providers may only use it to provide their services to us.
            </p>

            <h2>Links to other sites</h2>
            <p>Our site may link to other websites, such as maps. Their privacy practices are their own.</p>

            <h2>Retention and security</h2>
            <p>
              We keep inquiries sent through the website for at least two years as part of our business records, and we use reasonable safeguards to
              protect them.
              No method of transmission over the internet is completely secure.
            </p>

            <h2>Children</h2>
            <p>This website is intended for businesses and adults. We do not knowingly collect information from children under 13.</p>

            <h2>Your choices</h2>
            <p>
              You can ask us to access, correct or delete the personal information you submitted through the website by contacting us at{' '}
              <a href={`mailto:${s.email}`}>{s.email}</a> or {s.phone}.
            </p>

            <h2>Changes</h2>
            <p>We may update this policy from time to time. The effective date above shows when it last changed.</p>

            <h2>Contact</h2>
            <p>
              {firm}, {s.street}, {s.city}, {s.state} {s.zip}. See also our <Link href="/terms">Terms of Use</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
