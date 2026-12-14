import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHead } from '@/components/Chrome'
import { getSettings } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of use and disclaimer for The Nicholson Group LLC website.',
  alternates: { canonical: '/terms' },
}

// DRAFT for The Nicholson Group's review. Not legal advice; have counsel review before launch.
const EFFECTIVE = 'December 2026'

export default async function Terms() {
  const s = await getSettings()
  const firm = `${s.firmName} LLC`
  return (
    <>
      <PageHead label="Legal" title="Terms of Use" intro={`Effective ${EFFECTIVE}`} />
      <section className="section legal">
        <div className="wrap">
          <div className="prose">
            <p className="legal-note">
              Nothing on this website is an appraisal, an opinion of value, or professional, legal, tax or investment advice. An appraisal is provided only
              under a signed engagement agreement and is delivered in a written report.
            </p>
            <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>

            <h2>Information only</h2>
            <p>
              The content on this website, including descriptions of our services, experience, property types, service area and any answers from an automated
              website assistant, is general information about {firm}. It is not tailored to any property or situation and should not be relied on to make
              financial, lending, legal, tax or investment decisions. Do not rely on any figure, statement or example on this site as a value conclusion.
            </p>

            <h2>No appraiser-client relationship</h2>
            <p>
              Browsing this website, sending us an email, submitting the contact form, or using the website assistant does not create an appraiser-client
              relationship or any obligation to perform services. An engagement begins only when {firm} and the client sign a written engagement agreement that
              defines the intended use, intended users, scope of work and fee. Please do not send confidential information until an engagement is in place.
            </p>

            <h2>Professional standards</h2>
            <p>
              Appraisal assignments are performed in accordance with the Uniform Standards of Professional Appraisal Practice (USPAP) and the applicable
              standards of the Appraisal Institute, and are subject to the assumptions and limiting conditions stated in each report.
            </p>

            <h2>Client listing</h2>
            <p>
              Names in our client listing are organizations we have served. Their inclusion does not imply endorsement of {firm} or any particular opinion, and
              all trademarks belong to their owners. Specific references are available on request.
            </p>

            <h2>Accuracy and changes</h2>
            <p>
              We try to keep this website accurate and current, but it may contain errors or become out of date, and we may change it at any time without
              notice. The site is provided &ldquo;as is&rdquo; without warranties of any kind.
            </p>

            <h2>Limitation of liability</h2>
            <p>
              To the fullest extent permitted by law, {firm} is not liable for any loss or damage arising from your use of, or reliance on, this website or
              websites it links to.
            </p>

            <h2>Intellectual property</h2>
            <p>
              The text, logos and design of this website belong to {firm} or are used with permission. You may view and print pages for your own reference but
              may not copy them for commercial use without our written permission.
            </p>

            <h2>Acceptable use</h2>
            <p>Do not misuse the site, including by attempting to disrupt it, submitting spam or automated requests, or misusing the website assistant.</p>

            <h2>Governing law</h2>
            <p>These terms are governed by the laws of the State of Wisconsin.</p>

            <h2>Contact</h2>
            <p>
              Questions about these terms: <a href={`mailto:${s.email}`}>{s.email}</a> or {s.phone}. See also our <Link href="/privacy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
