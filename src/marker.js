// bbRCE-marker-20261217
// SSTI literal: {{7*7}}
// XSS literal in comment: <script>alert('bbRCE')</script>
const marker = "bbRCE-marker-20261217";
const sstiLiteral = "{{7*7}}";
const traversalLiteral = "../bbRCE";
const commandLiteral = "; echo bbRCE";

module.exports = { marker, sstiLiteral, traversalLiteral, commandLiteral };
