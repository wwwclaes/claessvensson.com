// The email address isn't in the HTML, so scrapers harvesting addresses for spam don't find it;
// the script puts it together from parts. #contact-line carries the text around the address
// in data-before and data-after, so each language version supplies its own words.
const email = ['info', 'claessvensson.com'].join('@');
document.querySelectorAll('[data-email]').forEach(a => { a.href = `mailto:${email}`; });
const line = document.getElementById('contact-line');
if (line) {
  const link = document.createElement('a');
  link.href = `mailto:${email}`;
  link.textContent = email;
  line.replaceChildren(line.dataset.before, link, line.dataset.after);
}
