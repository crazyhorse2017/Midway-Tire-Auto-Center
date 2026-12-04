import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import { intakeSchema, services, type IntakeRequest } from "../shared/intake";

type SubmissionState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; requestId: string }
  | { kind: "error"; message: string };

const initialValues: IntakeRequest = {
  fullName: "",
  email: "",
  phone: "",
  vehicleYear: "",
  vehicle: "",
  licensePlate: "",
  mileage: "",
  serviceDate: "",
  preferredTime: "Flexible",
  selectedServices: [],
  notes: "",
  replacedParts: "",
  writtenEstimate: "",
  additionalRepairs: "",
  smsConsent: false,
};

function Field({
  label,
  name,
  type = "text",
  required = false,
  placeholder,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}) {
  return (
    <label className="form-field">
      <span>{label}{required && <span className="required-mark"> *</span>}</span>
      <input
        autoComplete={autoComplete}
        maxLength={name === "phone" ? 30 : undefined}
        min={type === "date" ? new Date().toISOString().slice(0, 10) : undefined}
        name={name}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        type={type}
        value={value}
      />
    </label>
  );
}

export default function AppointmentPage() {
  const [values, setValues] = useState<IntakeRequest>(initialValues);
  const [submission, setSubmission] = useState<SubmissionState>({ kind: "idle" });
  const [formError, setFormError] = useState("");

  function update<K extends keyof IntakeRequest>(key: K, value: IntakeRequest[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setFormError("");
    if (submission.kind === "error") setSubmission({ kind: "idle" });
  }

  function toggleService(service: (typeof services)[number]) {
    const selected = values.selectedServices.includes(service)
      ? values.selectedServices.filter((item) => item !== service)
      : [...values.selectedServices, service];
    update("selectedServices", selected);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    const parsed = intakeSchema.safeParse(values);
    if (!parsed.success) {
      setFormError(
        parsed.error.issues[0]?.message ?? "Please check your information and try again.",
      );
      return;
    }

    setSubmission({ kind: "submitting" });
    try {
      const response = await fetch("/api/service-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const payload: { message?: string; requestId?: string } = await response.json();
      if (!response.ok) {
        throw new Error(payload.message || "We couldn’t send your request. Please try again.");
      }
      if (!payload.requestId) {
        throw new Error("We couldn’t confirm your request. Please call us to make sure we received it.");
      }
      setSubmission({ kind: "success", requestId: payload.requestId });
      setValues(initialValues);
    } catch (error) {
      setSubmission({
        kind: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <main className="appointment-page">
      <div className="site-container py-10 sm:py-14">
        <Link className="back-link" to="/"><ArrowLeft size={16} /> Back to Midway</Link>
        <div className="appointment-layout mt-7">
          <div className="appointment-intro">
            <p className="eyebrow eyebrow-light">We’ll take it from here</p>
            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl">Tell us what your car needs.</h1>
            <p className="mt-5 leading-7 text-slate-300">Share a few details and our team will reach out to discuss availability and next steps.</p>
            <div className="mt-8 space-y-4">
              <div className="intro-benefit"><span><Clock3 size={17} /></span><p><strong>Walk-ins welcome</strong><br />Request a time or stop by during business hours.</p></div>
              <div className="intro-benefit"><span><ShieldCheck size={17} /></span><p><strong>No surprises</strong><br />We’ll discuss your request before confirming a visit.</p></div>
            </div>
            <div className="mt-10 border-t border-white/15 pt-6 text-sm text-slate-400">
              Mon–Fri 8 AM–6 PM · Sat 8 AM–3 PM<br />
              <a className="mt-2 inline-block font-bold text-citrus hover:underline" href="tel:+13017621660">Prefer to call? (301) 762-1660</a>
            </div>
          </div>
          <div className="intake-card">
            {submission.kind === "success" ? (
              <div className="success-panel" role="status">
                <CheckCircle2 className="text-emerald-600" size={46} />
                <h2>Your request is on its way.</h2>
                <p>Thanks for reaching out. Our team will contact you to confirm availability. This is a request, not a confirmed appointment.</p>
                <p className="request-reference">Reference: {submission.requestId}</p>
                <button className="button button-dark mt-4" onClick={() => setSubmission({ kind: "idle" })} type="button">Send another request</button>
              </div>
            ) : (
              <>
                <div className="mb-7">
                  <p className="text-xs font-black uppercase tracking-[0.17em] text-blue">Appointment request</p>
                  <h2 className="mt-2 text-2xl font-black tracking-tight text-ink">Let’s get started</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">Fields marked with <span className="required-mark">*</span> are required.</p>
                </div>
                <form className="space-y-7" onSubmit={submit}>
                  <div className="form-grid">
                    <Field autoComplete="name" label="Full name" name="fullName" onChange={(value) => update("fullName", value)} placeholder="Your name" required value={values.fullName} />
                    <Field autoComplete="email" label="Email" name="email" onChange={(value) => update("email", value)} placeholder="you@example.com" required type="email" value={values.email} />
                    <Field autoComplete="tel" label="Phone" name="phone" onChange={(value) => update("phone", value)} placeholder="(301) 555-0123" required type="tel" value={values.phone} />
                  </div>

                  <div>
                    <h3 className="form-section-title">Your vehicle</h3>
                    <div className="form-grid">
                      <Field label="Year" name="vehicleYear" onChange={(value) => update("vehicleYear", value)} placeholder="e.g. 2022" value={values.vehicleYear} />
                      <Field label="Make & model" name="vehicle" onChange={(value) => update("vehicle", value)} placeholder="e.g. Honda Accord" value={values.vehicle} />
                      <Field label="License plate" name="licensePlate" onChange={(value) => update("licensePlate", value)} placeholder="Optional" value={values.licensePlate} />
                      <Field label="Mileage" name="mileage" onChange={(value) => update("mileage", value)} placeholder="Optional" value={values.mileage} />
                    </div>
                  </div>

                  <div>
                    <h3 className="form-section-title">What can we help with?</h3>
                    <div className="service-options">
                      {services.map((service) => (
                        <label className={`service-option ${values.selectedServices.includes(service) ? "service-option-selected" : ""}`} key={service}>
                          <input checked={values.selectedServices.includes(service)} onChange={() => toggleService(service)} type="checkbox" />
                          <span>{service}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="form-section-title">Preferred timing</h3>
                    <div className="form-grid">
                      <Field label="Preferred date" name="serviceDate" onChange={(value) => update("serviceDate", value)} type="date" value={values.serviceDate} />
                      <label className="form-field">
                        <span>Time of day</span>
                        <select onChange={(event) => update("preferredTime", event.target.value as IntakeRequest["preferredTime"])} value={values.preferredTime}>
                          <option>Flexible</option><option>Morning</option><option>Afternoon</option>
                        </select>
                      </label>
                    </div>
                  </div>

                  <label className="form-field">
                    <span>Anything else we should know?</span>
                    <textarea maxLength={2000} onChange={(event) => update("notes", event.target.value)} placeholder="Tell us about symptoms, questions, or special requests." rows={4} value={values.notes} />
                  </label>

                  <details className="optional-details">
                    <summary>Repair preferences <span>(optional)</span></summary>
                    <div className="form-grid mt-4">
                      {([
                        ["replacedParts", "Would you like replaced parts returned?"],
                        ["writtenEstimate", "Would you like a written estimate?"],
                        ["additionalRepairs", "May we contact you about additional repairs?"],
                      ] as const).map(([field, label]) => (
                        <label className="form-field" key={field}>
                          <span>{label}</span>
                          <select onChange={(event) => update(field, event.target.value as "Yes" | "No" | "")} value={values[field]}>
                            <option value="">Choose an option</option><option>Yes</option><option>No</option>
                          </select>
                        </label>
                      ))}
                    </div>
                  </details>

                  <label className="consent-row">
                    <input checked={values.smsConsent} onChange={(event) => update("smsConsent", event.target.checked)} type="checkbox" />
                    <span>I agree to receive transactional text messages about my service request, such as appointment reminders and repair updates. Message and data rates may apply. Reply HELP for help or STOP to opt out. Consent is optional.</span>
                  </label>
                  <p className="privacy-note">Your details are used to respond to this request. Submitting this form does not confirm an appointment.</p>
                  {formError && <p className="form-error" role="alert">{formError}</p>}
                  {submission.kind === "error" && <p className="form-error" role="alert">{submission.message}</p>}
                  <button className="button button-primary w-full" disabled={submission.kind === "submitting"} type="submit">
                    {submission.kind === "submitting" ? "Sending request…" : <>Send appointment request <ArrowRight size={17} /></>}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
