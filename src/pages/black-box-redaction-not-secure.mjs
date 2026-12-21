export default {
  slug: "black-box-redaction-not-secure",
  guide: true,
  title: "Why a Black Box Is Not a Redaction (PDF) — and What Actually Works | VeriRedact",
  description: "Drawing a black rectangle over PDF text hides it on screen but leaves the text in the file. Here is why that happens, a real court-filing example, and how to redact properly.",
  h1: "Why a Black Box Is Not a Redaction",
  blurb: "Covering text hides it on screen. It doesn't remove it.",
  related: ["how-to-check-pdf-redaction", "how-to-redact-pdf-on-mac", "remove-pdf-metadata-mac"],
  lead: "A black rectangle drawn over a PDF hides text from your eyes — not from the file. Anyone can usually copy the text right out from under it.",
  body: `<h2>What a PDF page really is</h2>
<p>A PDF page is a stack of drawing instructions: “draw this text here,” “draw this image there,” “fill this rectangle.” When you draw a black box with a markup or shape tool, you add one more instruction on top. The text instruction underneath is still in the file, unchanged.</p>
<p>That is why the classic failure looks like this: the PDF looks redacted on screen, but selecting the black area and pasting it into a text editor reveals everything.</p>
<h2>A real example</h2>
<p>In January 2019, a filing by Paul Manafort's lawyers in federal court contained “redacted” passages that reporters recovered simply by copying the blacked-out text and pasting it into another document. The court record was later replaced with a properly redacted version. The <a href="https://www.americanbar.org/groups/judicial/publications/judges_journal/2019/spring/embarrassing-redaction-failures/">ABA Judges' Journal</a> covers this and similar incidents.</p>
<h2>Ways a “redaction” leaks</h2>
<div class="table-wrap"><table>
<tr><th>Method</th><th>What stays in the file</th></tr>
<tr><td>Black rectangle or highlighter set to black</td><td>All the text underneath — selectable and searchable</td></tr>
<tr><td>Black text on a black background (in Word, then export to PDF)</td><td>The text itself, in a dark color</td></tr>
<tr><td>Removing text from the visible page only</td><td>Copies elsewhere: metadata, bookmarks, form field values, attachments, hidden layers</td></tr>
<tr><td>Scanning a printout with a marker on it</td><td>Usually safe for the text, but marker ink can be thin enough to read through on a high-contrast scan</td></tr>
</table></div>
<h2>What a real redaction does</h2>
<ol>
<li><strong>Removes the content</strong> from the page, not just its appearance.</li>
<li><strong>Removes hidden copies</strong> — document metadata, form fields, attachments, scripts, hidden layers.</li>
<li><strong>Is verified</strong> after saving, by trying to extract the text again.</li>
</ol>
<p>VeriRedact does all three: redacted pages are rebuilt from a 300 DPI image with the marked areas blacked out, hidden data is stripped on export, and the export is blocked if any residual text is found in the redacted areas. You can check the result yourself with the steps in <a href="/how-to-check-pdf-redaction">how to check a PDF redaction</a>.</p>`,
  faq: [
    ["Is drawing a black box in Preview a redaction?", "No. A rectangle from the Markup shape tools is an annotation drawn on top of the page. Preview on macOS 11 and later has a separate Tools › Redact command that removes the text; the shape tool does not."],
    ["Is printing to PDF enough?", "Not reliably. Depending on the app, “Print to PDF” may keep the text layer under the box. Always test the result."],
    ["How can I tell if a PDF was redacted properly?", "Try to select and copy the redacted area, search for a word you removed, and run a text extractor such as pdftotext. If any of those return the hidden words, the redaction failed."],
  ],
};
