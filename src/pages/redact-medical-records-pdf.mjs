export default {
  slug: "redact-medical-records-pdf",
  guide: true,
  title: "How to Redact Medical Records in a PDF (Offline, on Mac) | VeriRedact",
  description: "A practical guide to redacting identifiers from medical records and health documents in PDF form: common identifiers, scanned-record pitfalls, and an offline Mac workflow.",
  h1: "How to Redact Medical Records in a PDF",
  blurb: "Identifiers, scanned records and offline workflow.",
  related: ["how-to-check-pdf-redaction", "remove-pdf-metadata-mac", "redact-pdf-mac-offline"],
  lead: "Medical records are shared with insurers, attorneys, researchers and patients — and they're dense with identifiers in headers, footers, labels and scanned handwriting.",
  body: `<div class="note"><p>Your organization's privacy policies and the laws that apply to you decide what must be removed. VeriRedact is a software tool; using it does not by itself make a disclosure compliant, and it holds no compliance certifications.</p></div>
<h2>Identifiers to look for</h2>
<ul>
<li>Names of the patient, relatives, and sometimes staff</li>
<li>Dates directly related to the patient (birth, admission, discharge, death)</li>
<li>Addresses, phone numbers, email addresses</li>
<li>Medical record, account, health-plan and claim numbers</li>
<li>Social Security and other government ID numbers</li>
<li>Device identifiers and serial numbers, license plates</li>
<li>Photos and images that show the face or identifying marks</li>
</ul>
<h2>Where identifiers hide in medical PDFs</h2>
<ul>
<li><strong>Every page header and footer</strong> — EHR exports often repeat name, date of birth and MRN on each page.</li>
<li><strong>Barcodes and labels</strong> on scanned forms encode the patient ID even when the text is redacted.</li>
<li><strong>Scanned pages with an OCR layer</strong> — the invisible text layer can still contain the name after you black out the image.</li>
<li><strong>Metadata and file names</strong> such as “Smith_J_1962_discharge.pdf”.</li>
<li><strong>Annotations</strong> added by reviewers.</li>
</ul>
<h2>An offline workflow on Mac</h2>
<ol>
<li>Copy the records into a working folder; keep originals unchanged.</li>
<li>Review every page, including headers, footers, labels and barcodes.</li>
<li>Redact with a tool that removes content — VeriRedact rebuilds redacted pages from a 300 DPI image, which also removes any old OCR text layer on those pages. If you need searchable output, the optional offline OCR runs only after the redacted areas are solid black.</li>
<li>Export: metadata, form fields, scripts, attachments and hidden layers are cleared, and export is blocked if residual text is found in redacted areas.</li>
<li>Rename the output file so the name carries no identifiers.</li>
<li>Run the <a href="/how-to-check-pdf-redaction">verification tests</a> before sending.</li>
</ol>
<p>Because VeriRedact has no network permission, the records never leave the Mac during redaction.</p>`,
  faq: [
    ["Does redacting a scanned medical record remove the hidden OCR text?", "With tools that only cover the image, no — the invisible OCR layer can keep the name. VeriRedact rebuilds redacted pages from an image, so that page's text layer is not carried over."],
    ["Is it safe to upload medical records to a free online redaction site?", "It sends the records to a third party's server, which your policies may not allow. An offline tool avoids the upload."],
    ["Does VeriRedact make my disclosure compliant?", "No tool can do that by itself. VeriRedact removes what you mark and checks the result; what must be removed is decided by your policies and applicable law."],
  ],
};
