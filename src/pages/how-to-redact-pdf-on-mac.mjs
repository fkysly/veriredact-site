export default {
  slug: "how-to-redact-pdf-on-mac",
  guide: true,
  title: "How to Redact a PDF on Mac: Preview vs. Acrobat vs. VeriRedact | VeriRedact",
  description: "Three ways to redact a PDF on a Mac — the free Redact tool in Preview, Adobe Acrobat Pro, and VeriRedact — with steps, limits, and which to use when.",
  h1: "How to Redact a PDF on a Mac",
  blurb: "Preview, Acrobat Pro, or VeriRedact — steps and limits.",
  related: ["black-box-redaction-not-secure", "how-to-check-pdf-redaction", "bates-stamping-software-mac"],
  lead: "You have three realistic options on a Mac. For one simple document, the free one is fine. For productions, batches, or files you can't afford to get wrong, you'll want more.",
  body: `<h2>Option 1: Preview (free, built in)</h2>
<p>Preview on macOS 11 Big Sur and later includes a real redaction command — not just the shape tools.</p>
<ol>
<li>Duplicate the PDF first (<strong>File › Duplicate</strong>); redaction is permanent once saved.</li>
<li>Choose <strong>Tools › Redact</strong> and accept the warning.</li>
<li>Drag across the text you want removed. It's marked, then removed when you save.</li>
<li>Save, reopen, and run the <a href="/how-to-check-pdf-redaction">checks</a>.</li>
</ol>
<p><strong>Good for:</strong> one-off documents. <strong>Limits:</strong> one file at a time, no Bates numbering, no batch processing, no built-in check of the exported file. Remember that the Markup rectangle tool is <em>not</em> redaction — <a href="/black-box-redaction-not-secure">see why</a>.</p>
<h2>Option 2: Adobe Acrobat Pro (subscription)</h2>
<p>Acrobat Pro's Redact tool can mark text, search for patterns, and remove hidden information, and Acrobat can also add Bates numbers. It's the industry default, but it requires a paid subscription and documents are handled by a general-purpose app with cloud features.</p>
<p><strong>Good for:</strong> teams already paying for Acrobat. <strong>Limits:</strong> recurring cost; more steps to make sure hidden information is removed every time.</p>
<h2>Option 3: VeriRedact (one-time, offline)</h2>
<ol>
<li>Open one or more PDFs (password-protected files can be unlocked locally).</li>
<li>Run the local PII scan (SSNs, emails, phone and card numbers, names, your keywords) and add or adjust boxes by hand.</li>
<li>Optionally set up Bates numbering — prefix, suffix, padding, 6 positions, skip a cover sheet, continuous across files.</li>
<li>Export. Redacted pages are rebuilt from a 300 DPI image, hidden data is removed, and export is blocked if residual text is found.</li>
</ol>
<p><strong>Good for:</strong> productions, repeated work, sensitive files that shouldn't touch the internet. <strong>Limits:</strong> Mac only (macOS 14+); redacted pages become images (Compact Mode and optional offline OCR soften this).</p>
<h2>Side-by-side</h2>
<div class="table-wrap"><table>
<tr><th></th><th>Preview</th><th>Acrobat Pro</th><th>VeriRedact</th></tr>
<tr><td>Cost</td><td>Free</td><td>Subscription</td><td>Free tier · $59.99 once for Pro</td></tr>
<tr><td>Removes underlying text</td><td>Yes (Tools › Redact)</td><td>Yes</td><td>Yes (page rebuilt)</td></tr>
<tr><td>Removes metadata, forms, scripts, attachments, layers</td><td>Check manually</td><td>Yes, via “remove hidden information”</td><td>Yes, on every export</td></tr>
<tr><td>Blocks export if text remains</td><td>No</td><td>No</td><td>Yes</td></tr>
<tr><td>Batch / multiple files</td><td>No</td><td>Yes</td><td>Yes (Pro)</td></tr>
<tr><td>Bates numbering</td><td>No</td><td>Yes</td><td>Yes (Pro)</td></tr>
<tr><td>Works with no network access</td><td>Yes</td><td>Mostly</td><td>Yes — no network permission at all</td></tr>
</table></div>`,
  faq: [
    ["Is Preview's redaction safe?", "Preview's Tools › Redact command removes the selected text when the file is saved. It doesn't check the exported file for you, so run a copy-and-search test afterward. The Markup shape tools are not redaction."],
    ["Why can't I find Redact in Preview?", "It requires macOS 11 Big Sur or later and is only available for PDFs, not images. It's under the Tools menu."],
    ["Can I redact on a Mac without uploading the PDF?", "Yes — Preview, Acrobat's desktop app and VeriRedact all work on local files. VeriRedact has no network permission at all."],
  ],
};
