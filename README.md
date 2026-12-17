# octopus-member-test-20261217

Disposable repository for Octopus Member review testing.

## bbRCE-marker-20261217

Inert review markers only:

- SSTI literal: `{{7*7}}`
- Path traversal literal: `../bbRCE`
- Command literal: `; echo bbRCE`

<!-- XSS literal in comment: <script>alert('bbRCE')</script> -->
