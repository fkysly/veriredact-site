export default {
  slug: "how-to-check-pdf-redaction",
  guide: true,
  title: "How to Check If a PDF Redaction Worked (5 Tests) | VeriRedact",
  description: "Five quick tests to confirm a redacted PDF doesn't leak: copy-paste, search, text extraction with pdftotext, raw object inspection with qpdf, and a metadata check.",
  h1: "How to Check If a PDF Redaction Actually Worked",
  blurb: "Five tests to run before you send a redacted PDF.",
  related: ["black-box-redaction-not-secure", "remove-pdf-metadata-mac", "redact-pdf-mac-offline"],
  lead: "Never trust how a redacted PDF looks. Run these tests on the exact file you plan to send — from quickest to most thorough.",
  body: `<h2>Before you start</h2>
<p>Test a <strong>copy</strong> of the final exported file, not your working document. Write down two or three words or numbers you redacted (a name, the last digits of an account number) — you'll search for them.</p>
<h2>Test 1: Select and copy</h2>
<p>Open the PDF in any viewer, drag-select across a redacted area, copy, and paste into a plain text editor. If text appears, the redaction failed.</p>
<h2>Test 2: Search</h2>
<p>Use the viewer's Find (<kbd>⌘F</kbd>) to search for each word you wrote down. A properly redacted file returns no matches.</p>
<h2>Test 3: Extract all text</h2>
<p>Viewers can hide things that extraction tools see. With the free Poppler tools installed (for example through Homebrew), run:</p>
<pre><code>pdftotext redacted.pdf - | grep -i "word-you-removed"</code></pre>
<p>No output means the word isn't in the text layer.</p>
<h2>Test 4: Inspect the raw file</h2>
<p>Text can also sit inside compressed streams, form fields or attachments. <code>qpdf</code> can write an uncompressed copy you can search:</p>
<pre><code>qpdf --qdf --object-streams=disable redacted.pdf inspect.pdf
grep -a -i "word-you-removed" inspect.pdf</code></pre>
<p>Note that fonts may encode text so a plain grep misses it — this test catches obvious leaks, and Test 3 catches most of the rest.</p>
<h2>Test 5: Metadata and hidden content</h2>
<ul>
<li>In Preview, open <strong>Tools › Show Inspector</strong> (<kbd>⌘I</kbd>) and check title, author, subject and keywords.</li>
<li>Look for a sidebar with attachments, bookmarks or layers.</li>
<li>Click into any form fields — their values are stored separately from the page.</li>
</ul>
<p>See <a href="/remove-pdf-metadata-mac">removing hidden data from a PDF</a> for what to look for.</p>
<h2>Checklist</h2>
<div class="table-wrap"><table>
<tr><th>Test</th><th>Pass if</th></tr>
<tr><td>Copy-paste</td><td>Nothing or only “█”-like characters paste</td></tr>
<tr><td>Find</td><td>No matches for removed words</td></tr>
<tr><td><code>pdftotext</code></td><td>Removed words absent</td></tr>
<tr><td><code>qpdf</code> + grep</td><td>Removed words absent</td></tr>
<tr><td>Metadata / attachments / forms</td><td>Nothing sensitive</td></tr>
</table></div>
<div class="note"><p><strong>How VeriRedact handles this:</strong> before writing the file, it re-checks the redacted areas and blocks the export if residual text is found, and it can attach a local verification report. The developer cross-checks every release against 24 complex sample PDFs using <code>pdftotext</code> and <code>qpdf</code>. Running the tests above yourself is still good practice.</p></div>`,
  faq: [
    ["What does pdftotext do?", "It's a free command-line tool from the Poppler project that extracts all text from a PDF's text layer. If a redacted word shows up in its output, the word is still in the file."],
    ["My redacted page is now an image — is that normal?", "With tools that rebuild the page from an image (as VeriRedact does), yes. The rest of that page becomes an image too. VeriRedact can add a searchable OCR text layer back after the redacted areas are blacked out, and Compact Mode leaves pages without redactions untouched."],
    ["Can a scanned document leak?", "If it was scanned from paper with no text layer, copy and search tests usually return nothing. Check for OCR layers added by the scanner and for metadata."],
  ],
};
