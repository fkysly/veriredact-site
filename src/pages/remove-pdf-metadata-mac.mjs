export default {
  slug: "remove-pdf-metadata-mac",
  guide: true,
  title: "Remove Hidden Data & Metadata from a PDF on Mac | VeriRedact",
  description: "PDFs carry more than the visible page: author and title metadata, XMP, form field values, scripts, attachments and hidden layers. How to find each one on a Mac and remove it.",
  h1: "How to Remove Hidden Data and Metadata from a PDF on Mac",
  blurb: "Metadata, form values, attachments, layers — find and remove them.",
  related: ["how-to-check-pdf-redaction", "black-box-redaction-not-secure", "redact-pdf-mac-offline"],
  lead: "Redacting the visible page is only half the job. A PDF can carry names, file paths, earlier text and whole files in places you never see.",
  body: `<h2>Where hidden data lives</h2>
<div class="table-wrap"><table>
<tr><th>Location</th><th>What it can reveal</th><th>How to see it on a Mac</th></tr>
<tr><td>Document info (title, author, subject, keywords, creator app)</td><td>Who wrote it, original file name, software used</td><td>Preview › Tools › Show Inspector (⌘I)</td></tr>
<tr><td>XMP metadata</td><td>Same fields again, plus edit history in some workflows</td><td><code>exiftool -XMP:all file.pdf</code></td></tr>
<tr><td>Form fields (AcroForm)</td><td>Values typed into fields, stored apart from page text</td><td>Click into fields; check Preview's sidebar</td></tr>
<tr><td>JavaScript</td><td>Actions that run when the file opens</td><td><code>qpdf --qdf</code> then search for <code>/JavaScript</code></td></tr>
<tr><td>Embedded attachments</td><td>Entire original files (spreadsheets, emails, drafts)</td><td>Attachments panel in Acrobat Reader; search for <code>/EmbeddedFile</code></td></tr>
<tr><td>Hidden layers (optional content)</td><td>Content switched off in the viewer but still present</td><td>Layers panel in Acrobat Reader; search for <code>/OCProperties</code></td></tr>
<tr><td>Annotations and comments</td><td>Reviewer notes, deleted-text markups</td><td>Preview sidebar › Highlights and Notes</td></tr>
</table></div>
<h2>Removing it</h2>
<h3>Metadata only</h3>
<p>Command-line users can clear document info and XMP with <code>exiftool -all:all= file.pdf</code>. Be aware that exiftool's PDF edits are reversible: the old metadata stays in the file as an earlier revision unless you rewrite the file (for example with <code>qpdf file.pdf clean.pdf</code>).</p>
<h3>Everything at once</h3>
<p>Rebuilding the document is the most reliable way to drop everything you didn't intend to keep. When VeriRedact exports a redacted PDF it clears document info and XMP metadata, form fields, JavaScript, embedded attachments and hidden layers, and rebuilds redacted pages from a 300 DPI image. The app runs with no network access, so nothing is uploaded.</p>
<div class="note"><p><strong>Always verify:</strong> after cleaning, run the checks in <a href="/how-to-check-pdf-redaction">how to check a PDF redaction</a> on the exact file you'll send.</p></div>`,
  faq: [
    ["Does Preview remove PDF metadata?", "Preview shows document info in the Inspector, but it does not offer a one-click way to remove all metadata, form data, attachments and layers."],
    ["Does 'Print to PDF' remove metadata?", "It usually replaces some metadata and can flatten forms, but results vary by app. Check the output with the Inspector and a text extractor."],
    ["Is removing metadata enough to redact a document?", "No. Metadata is one hiding place. You still need to remove the sensitive content from the pages themselves and check the final file."],
  ],
};
