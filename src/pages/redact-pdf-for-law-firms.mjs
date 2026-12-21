export default {
  slug: "redact-pdf-for-law-firms",
  guide: true,
  title: "PDF Redaction & Bates Numbering for Law Firms on Mac | VeriRedact",
  description: "A practical Mac workflow for redacting court filings and discovery productions: what Federal Rule 5.2 asks you to redact, redaction before Bates numbering, and checking the result.",
  h1: "Redacting Filings and Productions: A Workflow for Law Firms on Mac",
  blurb: "Filing redactions, discovery productions and Bates — in one pass.",
  related: ["bates-numbering-format", "how-to-check-pdf-redaction", "bates-stamping-software-mac"],
  lead: "Small firms and solo practitioners on Macs often redact with whatever is at hand. Here is a repeatable workflow — and the rule that tells you what to remove from federal filings.",
  body: `<div class="note"><p>This page describes general practice and is not legal advice. Your court's local rules, protective orders and ESI protocols control.</p></div>
<h2>What federal filings must redact</h2>
<p><a href="https://www.law.cornell.edu/rules/frcp/rule_5.2">Federal Rule of Civil Procedure 5.2(a)</a> says that, unless an exception applies, a filing with the court may include only:</p>
<ul>
<li>the last four digits of a Social Security number or taxpayer-identification number;</li>
<li>the year of an individual's birth;</li>
<li>a minor's initials; and</li>
<li>the last four digits of a financial-account number.</li>
</ul>
<p>Bankruptcy (Rule 9037) and criminal (Rule 49.1) filings have parallel rules, and many state courts have their own. The responsibility to redact is on the filer.</p>
<h2>A repeatable workflow</h2>
<ol>
<li><strong>Work on copies.</strong> Keep originals untouched in a separate folder.</li>
<li><strong>Find everything.</strong> Search each document for SSNs, birth dates, account numbers, minors' names and privileged passages. Remember attachments and exhibits.</li>
<li><strong>Redact the content, not its look.</strong> Use a tool that removes text — never a black rectangle (<a href="/black-box-redaction-not-secure">why</a>).</li>
<li><strong>Clear hidden data.</strong> Metadata, comments, form values and attachments can carry the same information (<a href="/remove-pdf-metadata-mac">where to look</a>).</li>
<li><strong>Apply Bates numbers to the final pages</strong> for productions, continuing from your last production (<a href="/bates-numbering-format">format guide</a>).</li>
<li><strong>Verify the exported file</strong> with copy, search and text-extraction tests (<a href="/how-to-check-pdf-redaction">checklist</a>).</li>
<li><strong>Log it.</strong> Keep a record of what was redacted and why — useful for a redaction or privilege log.</li>
</ol>
<h2>How VeriRedact fits</h2>
<p>VeriRedact combines steps 3 to 6 in one offline Mac app: redacted pages are rebuilt from a 300 DPI image so the text is gone, hidden data is cleared on export, Bates numbers run continuously across multiple files, and export is blocked if residual text is found. A local verification report can go into your file. Nothing is uploaded — the app has no network permission — which matters when your engagement letter or protective order limits where client documents go.</p>
<p>VeriRedact is a tool, not a compliance service: deciding what to redact remains the attorney's call.</p>`,
  faq: [
    ["What must be redacted from a federal court filing?", "Under FRCP 5.2(a), only the last four digits of SSNs, taxpayer IDs and financial-account numbers, the year of birth, and a minor's initials may appear, unless an exception applies."],
    ["Should I Bates-number before or after redacting?", "Generally after: redact, then apply Bates numbers to the final production pages, or do both in a single pass."],
    ["Is it safe to use an online redaction website for client documents?", "Uploading client documents to a third-party server may conflict with confidentiality duties or protective orders. Offline tools avoid that question entirely."],
  ],
};
