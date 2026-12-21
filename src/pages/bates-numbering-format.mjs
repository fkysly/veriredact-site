export default {
  slug: "bates-numbering-format",
  guide: true,
  title: "Bates Numbering Format: Prefix, Padding & Examples | VeriRedact",
  description: "How a Bates number is built — prefix, zero-padded sequence, optional suffix — with examples, padding math, placement tips, and how continuous numbering works across files.",
  h1: "Bates Numbering Format: Prefixes, Padding and Examples",
  blurb: "Anatomy of a Bates number and how to choose a format.",
  related: ["bates-stamping-software-mac", "redact-pdf-for-law-firms", "how-to-redact-pdf-on-mac"],
  lead: "A Bates number gives every page in a production a unique, sequential ID so anyone can cite “ABC000123” and land on exactly one page.",
  body: `<h2>Anatomy of a Bates number</h2>
<div class="table-wrap"><table>
<tr><th>Part</th><th>Example</th><th>Purpose</th></tr>
<tr><td>Prefix</td><td><code>SMITH</code>, <code>ACME-</code>, <code>DEF</code></td><td>Identifies the producing party, client or matter</td></tr>
<tr><td>Number</td><td><code>000123</code></td><td>Sequential page counter, zero-padded to a fixed width</td></tr>
<tr><td>Suffix (optional)</td><td><code>-CONF</code></td><td>Marks a category such as confidentiality designation</td></tr>
</table></div>
<p>Put together: <code>ACME-000123</code> or <code>SMITH0000123-CONF</code>.</p>
<h2>Why numbers are zero-padded</h2>
<p>Padding to a fixed width keeps numbers the same length so they sort correctly in file lists and databases (<code>000010</code> sorts after <code>000009</code>; <code>10</code> sorts before <code>9</code> as text). Choose a width that covers the whole case with room to spare:</p>
<div class="table-wrap"><table>
<tr><th>Digits</th><th>Pages covered</th><th>Typical use</th></tr>
<tr><td>6</td><td>up to 999,999</td><td>Most small and mid-size matters</td></tr>
<tr><td>7</td><td>up to 9,999,999</td><td>Large productions</td></tr>
<tr><td>8</td><td>up to 99,999,999</td><td>Very large or multi-party matters</td></tr>
</table></div>
<p>Check your ESI protocol or court order first — many specify the prefix and width.</p>
<h2>Continuous numbering across files</h2>
<p>A production is usually many files. Numbers continue from one file to the next: if <code>Exhibit-A.pdf</code> has 42 pages stamped <code>ACME-000001</code>–<code>ACME-000042</code>, <code>Exhibit-B.pdf</code> starts at <code>ACME-000043</code>. Later productions start where the last one ended, so no number is used twice. Many teams name each file by its beginning Bates number (the “Beg Bates”) — e.g. <code>ACME-000043.pdf</code>.</p>
<h2>Where to place the stamp</h2>
<ul>
<li>Use a corner — lower right is the most common — so the stamp doesn't cover content.</li>
<li>Keep a small margin so the stamp survives printing and scanning.</li>
<li>Watch rotated (landscape) pages: the stamp should land in the same corner of the page as it's read.</li>
</ul>
<h2>Redact first, then number</h2>
<p>Bates numbers identify the pages as produced, so apply redactions first and number the final pages — or do both in one pass. VeriRedact can redact and Bates-number in the same offline workflow, with custom prefix and suffix, padding, 6 stamp positions, cover-sheet skipping and continuous numbering across files.</p>`,
  faq: [
    ["What does a Bates number look like?", "Usually a short prefix plus a zero-padded number, like ABC000123. An optional suffix can mark a category."],
    ["How many digits should a Bates number have?", "Six digits covers up to 999,999 pages and suits most matters; use seven or eight for very large productions. Follow your ESI protocol if it specifies a width."],
    ["Do Bates numbers restart for each file?", "No. Numbering normally runs continuously through every file in a production and continues in later productions."],
  ],
};
