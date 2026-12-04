import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo";
import { business } from "../data/business";

export default function AppointmentPage() {
  return (
    <main className="page-main appointment-main">
      <Seo
        title={`Request Service | ${business.name}`}
        description="Open the existing Midway Tire & Auto Center service request form. The shop will follow up to confirm availability."
        path="/appointment"
      />
      <div className="site-container page-content appointment-content">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to home</Link>
        <p className="eyebrow">Request service</p>
        <h1>Send a service request</h1>
        <p className="page-lead">
          The shop’s existing form is hosted by LeadConnector. It collects vehicle and service details and includes the shop’s repair authorization and service terms.
        </p>
        <div className="provider-notice">
          <Info size={20} />
          <p>
            You’ll continue to the service form hosted by the shop’s provider. Submitting a request does not confirm an appointment; the shop must follow up about availability.
          </p>
        </div>
        <a className="button button-primary provider-button" href={business.bookingUrl}>
          Continue to service request form <ArrowUpRight size={18} />
        </a>
        <p className="provider-fallback">
          If the form does not open, call <a href={business.phoneLink}>{business.phone}</a>.
        </p>
      </div>
    </main>
  );
}
