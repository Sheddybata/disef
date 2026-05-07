import { DONATION, contactWhatsAppLink } from "@/data/site";

const PARTNERSHIP_WHATSAPP_INTRO =
  "Hello Dr. Isa El-Buba Foundation,\n\nI'd like to start a conversation about partnering with your organization.";

export function GetInvolvedPage() {
  return (
    <div className="page">
      <section className="page-hero band-gold">
        <div className="container narrow">
          <p className="eyebrow">Get involved</p>
          <h1>Partner with us to expand what is possible</h1>
          <p className="lead">
            Gifts, volunteer time, and institutional partnerships all strengthen community-led change—safely,
            transparently, and with respect.
          </p>
        </div>
      </section>

      <section className="section" id="donate">
        <div className="container narrow prose">
          <div className="number-heading">
            <span className="number-badge" aria-hidden>
              1
            </span>
            <h2>Donate</h2>
          </div>
          <p>
            Gifts of any size bring hope—meals at an orphanage, scholarships, medical supplies, and training
            materials. Every contribution is stewarded toward programs; we are committed to accountability and clarity.
          </p>
          <div className="donation-card">
            <p>
              <strong>Bank transfer</strong>
            </p>
            <dl className="donation-details">
              <div>
                <dt>Account name</dt>
                <dd>{DONATION.accountName}</dd>
              </div>
              <div>
                <dt>Bank</dt>
                <dd>{DONATION.bankName}</dd>
              </div>
              <div>
                <dt>Account number</dt>
                <dd className="mono">{DONATION.accountNumber}</dd>
              </div>
            </dl>
            <p className="muted small">
              Always verify account details through official channels before large transfers. A formal receipting process
              can be described here when available.
            </p>
          </div>
        </div>
      </section>

      <section className="section band-muted" id="volunteer">
        <div className="container narrow prose">
          <div className="number-heading">
            <span className="number-badge" aria-hidden>
              2
            </span>
            <h2>Volunteer</h2>
          </div>
          <p>
            Give your time and talents—clinics, workshops, and community events need educators, medical professionals,
            tradespeople, and people with digital skills. We host orientations so volunteers understand safeguarding and
            field expectations.
          </p>
          <blockquote className="pullquote">
            <p>“It was humbling to be part of this—it reinforced why this mission is so vital.”</p>
            <footer>— volunteer reflection (placeholder attribution)</footer>
          </blockquote>
          <p>
            <a className="btn btn-primary" href="mailto:info@isaelbubafoundation.org?subject=Volunteer%20inquiry">
              Email a volunteer inquiry
            </a>
          </p>
        </div>
      </section>

      <section className="section" id="partner">
        <div className="container narrow prose">
          <div className="number-heading">
            <span className="number-badge" aria-hidden>
              3
            </span>
            <h2>Partner with us</h2>
          </div>
          <p>
            Churches, NGOs, and companies can co-sponsor outreaches, underwrite training cohorts, or provide in-kind
            resources. Tell us your goals—we will explore alignment and shared impact metrics.
          </p>
          <p>
            <a
              className="text-link"
              href={contactWhatsAppLink(PARTNERSHIP_WHATSAPP_INTRO)}
              target="_blank"
              rel="noreferrer"
            >
              Start a partnership conversation
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
