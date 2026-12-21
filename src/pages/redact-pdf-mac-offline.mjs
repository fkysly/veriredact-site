export default {
  slug: "redact-pdf-mac-offline",
  title: "Offline PDF Redaction Software for Mac — Text Removed, Not Covered | VeriRedact",
  description: "Redact PDFs on your Mac without uploading them. VeriRedact rebuilds redacted pages at 300 DPI so the text underneath is gone, strips hidden data, and blocks export if residual text is found. $59.99 one-time.",
  h1: "Redact PDF Files on Mac — Permanently and Offline",
  blurb: "How VeriRedact removes text instead of covering it.",
  related: ["black-box-redaction-not-secure", "how-to-check-pdf-redaction", "remove-pdf-metadata-mac"],
  lead: "Stop uploading confidential PDFs to online redaction websites and stop relying on black rectangles that can be removed. VeriRedact runs inside the macOS App Sandbox with no network entitlements and removes redacted content from the file itself.",
  body: `<img class="shot" src="/assets/shot-audit.jpg" alt="VeriRedact export self-check report after redacting a PDF" width="1280" height="800">
<h2>How the redaction works</h2>
<ul>
<li><strong>Pages are rebuilt, not covered.</strong> Each page you redact is rasterized at 300 DPI, the marked areas are filled with solid black pixels, and a new PDF page is built from that image. The original text on that page is not carried over, so it cannot be selected, copied, or extracted.</li>
<li><strong>Hidden data is removed.</strong> Export clears document metadata (Info dictionary and XMP), form fields (AcroForm), JavaScript, embedded file attachments, and hidden layers (optional content groups).</li>
<li><strong>Export is fail-closed.</strong> Before writing the file, VeriRedact re-checks the redacted areas. If any residual text is detected, export is blocked and no file is written. You can attach a local verification report to the output.</li>
<li><strong>Find what to redact.</strong> A local scan flags Social Security numbers, email addresses, phone numbers, card numbers (Luhn-checked) and personal names (Apple's on-device language tagging), plus your own keywords — for one file or the whole batch. You review and adjust every box.</li>
<li><strong>Real-world PDFs.</strong> Rotated pages (90°, 180°, 270°) are handled, and password-protected PDFs can be unlocked locally with the password.</li>
</ul>
<h2>The trade-off you should know about</h2>
<p>Rebuilding a page from an image is what makes the redaction safe, but it also turns the rest of that page into an image. VeriRedact gives you two options:</p>
<ul>
<li><strong>Compact Mode (redacted pages only):</strong> only pages that contain redactions are rebuilt; untouched pages keep their original text and the file stays small.</li>
<li><strong>Rebuild searchable text (offline OCR):</strong> after the redacted areas are already solid black pixels, Apple Vision OCR runs on your Mac to add a searchable text layer back — so there is nothing under the black boxes to recognize.</li>
</ul>
<h2>Measured on real files</h2>
<div class="table-wrap"><table>
<tr><th>Test</th><th>Result</th></tr>
<tr><td>24 complex sample PDFs (scans, forms, password-protected, attachments, layers, rotated pages, 500+ page bundles)</td><td>No residual redacted text found by external <code>pdftotext</code> and <code>qpdf</code> checks</td></tr>
<tr><td>500+ page PDF at 300 DPI</td><td>About 15 seconds, peak memory about 277 MB</td></tr>
</table></div>
<p>These are the developer's own measurements on Apple silicon. Your timings will vary with page count and hardware. You can repeat the checks yourself — see <a href="/how-to-check-pdf-redaction">how to check a PDF redaction</a>.</p>
<h2>Why offline matters</h2>
<p>Online redaction tools work by uploading your document to someone else's server. For contracts, medical records, personnel files or discovery material, that upload may itself be the problem. VeriRedact cannot upload anything: the app's sandbox has no network permission at all, and its App Store privacy label is “Data Not Collected.”</p>`,
  faq: [
    ["Does VeriRedact need an internet connection?", "No. The app has no network entitlements in its macOS sandbox, so all processing happens on your Mac."],
    ["Can someone undo a VeriRedact redaction?", "Redacted pages are rebuilt from a 300 DPI image with the marked areas blacked out, and the original text on those pages is not copied into the new file. There is no hidden layer to remove. Export is blocked if residual text is detected."],
    ["Is it free?", "The download is free and includes the full workspace, local PII scan, manual redaction, Bates preview and a watermarked sample export. Pro is a $59.99 one-time purchase for watermark-free export, batch processing, multi-file Bates numbering and verification reports."],
    ["Which Macs are supported?", "macOS 14.0 or later, on both Apple silicon and Intel Macs."],
  ],
};
