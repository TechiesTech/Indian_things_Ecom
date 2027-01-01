import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, LockKeyhole, Pencil, ShieldCheck } from 'lucide-react';

const initialForm = {
  businessType: '',
  gstin: '',
  fssai: '',
  permanentAddress: '',
  dispatchAddress: '',
  sameAddress: false,
};

function formatAddress(address) {
  if (!address) return '';
  return [
    address.houseFlat,
    address.streetArea,
    address.landmark,
    address.city,
    address.state,
    address.pincode,
  ].filter(Boolean).join(', ');
}

function DocumentUpload({ id, label, description, file, onChange }) {
  return (
    <div className="rounded-lg border border-dashed border-amber-700/50 bg-amber-50/40 p-3">
      <label htmlFor={id} className="flex cursor-pointer items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-amber-100 text-amber-900">
          <FileText className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-bold text-slate-800">{label} (PDF only) *</span>
          <span className="block truncate text-[10px] text-slate-500">
            {file?.name || description}
          </span>
        </span>
        <span className="rounded border border-slate-300 bg-white px-2.5 py-1.5 text-[10px] font-bold text-slate-800">
          Choose PDF
        </span>
      </label>
      <input
        id={id}
        type="file"
        accept="application/pdf,.pdf"
        required
        className="sr-only"
        onChange={(event) => onChange(event.target.files?.[0] || null)}
      />
    </div>
  );
}

export function VendorRequestForm({ userProfile, addresses }) {
  const permanentAddress = addresses.find((address) => address.isDefault) || addresses[0];
  const [form, setForm] = useState({
    ...initialForm,
    permanentAddress: formatAddress(permanentAddress),
    dispatchAddress: formatAddress(permanentAddress),
  });
  const [aadhaarFile, setAadhaarFile] = useState(null);
  const [panFile, setPanFile] = useState(null);
  const [documentError, setDocumentError] = useState('');
  const [submissionMessage, setSubmissionMessage] = useState('');
  const [eligibilityChecked, setEligibilityChecked] = useState(false);
  const hasAccountPrerequisites = Boolean(
    userProfile.email && userProfile.phone && form.permanentAddress.trim(),
  );

  const updateForm = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === 'permanentAddress' && current.sameAddress ? { dispatchAddress: value } : {}),
    }));
    setSubmissionMessage('');
  };

  const setDocument = (setter) => (file) => {
    setDocumentError('');
    setSubmissionMessage('');
    if (file && (file.type !== 'application/pdf' || file.size > 5 * 1024 * 1024)) {
      setDocumentError('Select a PDF file no larger than 5 MB.');
      setter(null);
      return;
    }
    setter(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!aadhaarFile || !panFile) {
      setDocumentError('Upload both your Aadhaar and PAN documents to continue.');
      return;
    }
    setSubmissionMessage(
      'Your form is complete, but vendor requests are not connected to the admin submission service yet. Your request has not been sent.',
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Request to Become a Vendor</h3>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-slate-600">
            Upgrade your Indian Things user account to sell GI-tagged crafts, home essentials, or curated products.
            Your application will be reviewed before vendor access is granted.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEligibilityChecked(true)}
          aria-pressed={eligibilityChecked}
          className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-900 hover:bg-amber-100"
        >
          <ShieldCheck className="h-3 w-3" />
          Eligibility Check
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <section aria-labelledby="vendor-account-details" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 id="vendor-account-details" className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-tertiary text-[10px] text-white">1</span>
              Account Eligibility &amp; Existing Details
            </h4>
            <span className={`inline-flex items-center gap-1 text-[10px] font-semibold ${hasAccountPrerequisites ? 'text-emerald-700' : 'text-amber-800'}`}>
              <CheckCircle2 className="h-3.5 w-3.5" />
              {hasAccountPrerequisites ? 'All User Prerequisites Verified' : 'Complete your registered account details'}
            </span>
          </div>

          {eligibilityChecked && !hasAccountPrerequisites && (
            <p role="status" className="text-xs text-amber-900">
              Add your registered email, mobile number, and permanent address to complete the account eligibility check.
            </p>
          )}
          {eligibilityChecked && hasAccountPrerequisites && (
            <p role="status" className="text-xs text-emerald-700">
              Your registered email, mobile number, and permanent address meet the account prerequisites.
            </p>
          )}

          <div className="grid gap-3 rounded-lg border border-slate-200 bg-slate-50/60 p-3 sm:grid-cols-3">
            <label className="text-[10px] font-bold text-slate-700">
              Registered Email <span className="float-right inline-flex items-center gap-1 font-normal text-slate-500"><LockKeyhole className="h-3 w-3" />Read-only</span>
              <input readOnly value={userProfile.email || ''} className="mt-1.5 h-9 w-full rounded border border-slate-200 bg-slate-100 px-2 text-xs font-normal text-slate-600" />
            </label>
            <label className="text-[10px] font-bold text-slate-700">
              Mobile Number <span className="float-right inline-flex items-center gap-1 font-normal text-slate-500"><LockKeyhole className="h-3 w-3" />Read-only</span>
              <input readOnly value={userProfile.phone || ''} className="mt-1.5 h-9 w-full rounded border border-slate-200 bg-slate-100 px-2 text-xs font-normal text-slate-600" />
            </label>
            <label className="text-[10px] font-bold text-slate-700">
              Current Account Role
              <span className={`float-right font-semibold ${hasAccountPrerequisites ? 'text-emerald-700' : 'text-amber-800'}`}>
                {hasAccountPrerequisites && <CheckCircle2 className="mr-1 inline h-3 w-3" />}
                {hasAccountPrerequisites ? 'Eligible' : 'Details Required'}
              </span>
              <input readOnly value="User (Standard)" className="mt-1.5 h-9 w-full rounded border border-slate-200 bg-slate-100 px-2 text-xs font-normal text-slate-600" />
            </label>

            <label className="text-[10px] font-bold text-slate-700 sm:col-span-1">
              Permanent Address *
              <span className="float-right inline-flex items-center gap-1 font-normal text-amber-800">
                <Pencil className="h-3 w-3" />
                Editable
              </span>
              <textarea
                required
                rows={3}
                value={form.permanentAddress}
                onChange={(event) => updateForm('permanentAddress', event.target.value)}
                placeholder="Enter your permanent address"
                className="mt-1.5 w-full rounded border border-slate-300 bg-white p-2 text-xs font-normal text-slate-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <span className="mt-1 block font-normal leading-4 text-slate-500">Prefilled from your saved address. Update it if it has changed.</span>
            </label>
            <label className="text-[10px] font-bold text-slate-700 sm:col-span-2">
              Current / Dispatch Address *
              <span className="float-right inline-flex items-center gap-1 font-normal">
                <input
                  type="checkbox"
                  checked={form.sameAddress}
                  onChange={(event) => {
                    const sameAddress = event.target.checked;
                    setForm((current) => ({
                      ...current,
                      sameAddress,
                      dispatchAddress: sameAddress ? current.permanentAddress : current.dispatchAddress,
                    }));
                  }}
                  className="accent-amber-500"
                />
                Same as Permanent
              </span>
              <textarea
                required
                rows={3}
                value={form.dispatchAddress}
                disabled={form.sameAddress}
                onChange={(event) => updateForm('dispatchAddress', event.target.value)}
                placeholder="Enter the address used for dispatch and pickup"
                className="mt-1.5 w-full rounded border border-slate-300 bg-white p-2 text-xs font-normal text-slate-800 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200 disabled:bg-slate-100"
              />
              <span className="mt-1 block font-normal leading-4 text-slate-500">Used for pickup and dispatch verification. You can edit it before submitting.</span>
            </label>
          </div>
        </section>

        <section aria-labelledby="vendor-business-details" className="space-y-3 border-t border-slate-200 pt-4">
          <div>
            <h4 id="vendor-business-details" className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-tertiary text-[10px] text-white">2</span>
              Business Details &amp; KYC Document Uploads
            </h4>
            <p className="ml-7 text-[10px] text-slate-500">Provide your business registration number and upload Aadhaar and PAN in PDF format.</p>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-[10px] font-bold text-slate-700">
              Business Type *
              <select
                required
                value={form.businessType}
                onChange={(event) => updateForm('businessType', event.target.value)}
                className="mt-1.5 h-9 w-full rounded border border-slate-300 bg-white px-2 text-xs font-normal focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              >
                <option value="">Select business type...</option>
                <option>Individual / Sole Proprietor</option>
                <option>Partnership</option>
                <option>Private Limited Company</option>
                <option>Limited Liability Partnership</option>
                <option>Self Help Group / Artisan Collective</option>
              </select>
            </label>
            <label className="text-[10px] font-bold text-slate-700">
              GSTIN Number *
              <input
                required
                maxLength={15}
                pattern="[A-Za-z0-9]{15}"
                value={form.gstin}
                onChange={(event) => updateForm('gstin', event.target.value.toUpperCase())}
                placeholder="e.g. 36AABCU9603R1ZM"
                className="mt-1.5 h-9 w-full rounded border border-slate-300 px-2 text-xs font-normal uppercase focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <span className="mt-1 block font-normal text-slate-500">15-character Goods &amp; Services Tax ID</span>
            </label>
            <label className="text-[10px] font-bold text-slate-700">
              FSSAI Certification Number
              <input
                type="text"
                maxLength={14}
                pattern="[0-9]{14}"
                value={form.fssai}
                onChange={(event) => updateForm('fssai', event.target.value.replace(/\D/g, ''))}
                placeholder="e.g. 11223344556677"
                className="mt-1.5 h-9 w-full rounded border border-slate-300 px-2 text-xs font-normal focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
              />
              <span className="mt-1 block font-normal text-slate-500">14-digit license (required for food, tea, &amp; spices)</span>
            </label>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <DocumentUpload
              id="vendor-aadhaar"
              label="Aadhaar Card"
              description="PDF format only · Max 5 MB · Masked or full e-Aadhaar"
              file={aadhaarFile}
              onChange={setDocument(setAadhaarFile)}
            />
            <DocumentUpload
              id="vendor-pan"
              label="PAN Card"
              description="PDF format only · Max 5 MB · Individual or Business PAN"
              file={panFile}
              onChange={setDocument(setPanFile)}
            />
          </div>

          {documentError && <p role="alert" className="text-xs font-medium text-rose-700">{documentError}</p>}
          {submissionMessage && <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">{submissionMessage}</p>}

          <div className="flex flex-col gap-3 rounded-lg border border-amber-200 bg-amber-50/50 p-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] leading-4 text-slate-700">
              <strong className="block text-slate-900">Admin Verification Required</strong>
              Once submitted, an admin reviews your KYC documents before vendor access is granted.
            </p>
            <button type="submit" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 transition hover:bg-amber-500">
              Submit Request for Admin Verification
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
