export default {
  slug: "redact-pdf-for-hr",
  guide: true,
  title: "Redacting Employee Records & HR Documents (PDF) on Mac | VeriRedact",
  description: "What HR teams typically redact before sharing personnel files, investigation reports and payroll records — and how to do it offline on a Mac without leaking hidden data.",
  h1: "Redacting Employee Records and HR Documents",
  blurb: "Personnel files, investigations, payroll — what to remove.",
  related: ["how-to-check-pdf-redaction", "remove-pdf-metadata-mac", "redact-pdf-mac-offline"],
  lead: "HR shares documents with lawyers, auditors, agencies and employees themselves. Each time, some of what's in the file isn't theirs to see.",
  body: `<div class="note"><p>Which information you must withhold depends on your jurisdiction, policies and the request. This page is a practical checklist, not legal advice.</p></div>
<h2>When HR redacts</h2>
<ul>
<li>Responding to an employee's request for their own personnel file</li>
<li>Sharing investigation reports where witnesses or other employees are named</li>
<li>Sending payroll, benefits or I-9 records to auditors or outside counsel</li>
<li>Responding to agency charges or subpoenas</li>
<li>Public-records requests, for public-sector employers</li>
</ul>
<h2>Commonly redacted items</h2>
<div class="table-wrap"><table>
<tr><th>Category</th><th>Examples</th></tr>
<tr><td>Government identifiers</td><td>Social Security numbers, passport and driver's license numbers</td></tr>
<tr><td>Financial</td><td>Bank account and routing numbers on direct-deposit forms, salary of other employees</td></tr>
<tr><td>Contact and family</td><td>Home addresses, personal phone numbers, dependents' names and birth dates</td></tr>
<tr><td>Health-related</td><td>Medical notes, leave reasons, accommodation details — often kept in a separate confidential file</td></tr>
<tr><td>Third parties</td><td>Names and statements of complainants and witnesses in investigations</td></tr>
<tr><td>Privileged</td><td>Advice from counsel included in the file</td></tr>
</table></div>
<h2>Where HR redactions go wrong</h2>
<ul>
<li><strong>Black boxes</strong> drawn over text that can still be copied (<a href="/black-box-redaction-not-secure">why</a>).</li>
<li><strong>Fillable forms</strong> — W-4s, direct-deposit and benefits forms keep typed values in form fields separate from the page.</li>
<li><strong>Metadata</strong> naming the author or investigator, or an original file name like “Termination – J. Doe”.</li>
<li><strong>Attachments</strong> such as an original email or spreadsheet embedded in the PDF.</li>
</ul>
<h2>Doing it on a Mac without uploading</h2>
<p>Personnel files shouldn't go to online PDF websites. VeriRedact runs entirely on your Mac with no network permission. Redacted pages are rebuilt from a 300 DPI image, form fields, metadata, attachments, scripts and hidden layers are cleared on export, and export is blocked if residual text is found. Pro processes multiple files in one batch.</p>`,
  faq: [
    ["Do I need to redact other employees' information from a personnel file?", "Commonly yes — files often contain other employees' names, statements or pay. Check your jurisdiction's rules and company policy."],
    ["Why do fillable HR forms leak after redaction?", "Values typed into form fields are stored separately from the page text, so covering or removing the visible text may leave the field value in the file. Clear or flatten form fields before sending."],
    ["Can I batch-redact HR files?", "Yes. VeriRedact Pro processes multiple PDFs in a batch, offline."],
  ],
};
