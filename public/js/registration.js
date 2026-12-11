
const form = document.querySelector('#registration');
const groups = [...form.querySelectorAll('[data-key]')];
const submitButton = form.querySelector('[type=submit]');
function controls(group) { return [...group.querySelectorAll('input, select, textarea')]; }
function problem(group) {
  const inputs = controls(group), input = inputs[0], value = input.value.trim();
  if (['checkbox','radio'].includes(input.type)) return inputs.some(el => el.checked) ? '' : 'Select an option to continue.';
  if (input.validity.badInput) return 'Enter a whole number from 1 to 40.';
  if (!value) return input.required ? 'Please complete this field.' : '';
  if (input.minLength > 0 && value.length < input.minLength) return 'Enter at least ' + input.minLength + ' characters.';
  if (input.maxLength > 0 && value.length > input.maxLength) return 'Use ' + input.maxLength + ' characters or fewer.';
  if (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email, such as alex@example.com.';
  if (input.type === 'tel' && !new RegExp('^(?:' + input.dataset.phone + ')$').test(value)) return 'Use 7–15 digits with optional spaces, parentheses or hyphens.';
  if (input.type === 'number' && (!/^\d+$/.test(value) || +value < 1 || +value > 40)) return 'Enter a whole number from 1 to 40.';
  if (input.type === 'url') {
    try { if (!/^https?:\/\//i.test(value) || !new URL(value).hostname || /\s/.test(value)) throw new Error(); }
    catch { return 'Enter a full HTTP or HTTPS URL.'; }
  }
  return '';
}
function feedback(group) {
  const error = problem(group);
  group.querySelector('.error').textContent = error;
  group.dataset.state = error ? 'invalid' : controls(group)[0].value.trim() ? 'valid' : '';
  controls(group).forEach(input => input.setAttribute('aria-invalid', String(Boolean(error))));
  return !error;
}
function update() {
  const required = groups.filter(group => group.dataset.required === 'true');
  const percent = Math.round(100 * required.filter(group => !problem(group)).length / required.length);
  document.querySelector('progress').value = percent;
  document.querySelector('#completion .progress-bar').style.width = percent + '%';
  document.querySelector('#percent').textContent = percent + '%';
  document.querySelector('#skillCount').textContent = '(' + form.querySelectorAll('[name=skills]:checked').length + ' selected)';
  document.querySelector('#chars').textContent = form.elements.motivation.value.length + ' / 500';
  const domain = form.elements.domain.value;
  form.elements.focus.closest('.field').hidden = !domain;
  document.querySelector('#focusLabel').textContent = domain ? domain + ' focus' : 'Domain focus';
}
document.querySelector('#completion').hidden = false;
for (const event of ['input','change','blur']) form.addEventListener(event, e => {
  const group = e.target.closest('.field');
  if (!group) return;
  if (event === 'change' && group.dataset.key === 'domain') {
    form.elements.focus.value = '';
    feedback(form.elements.focus.closest('.field'));
  }
  feedback(group); update();
}, true);
form.addEventListener('submit', e => {
  const invalid = groups.filter(group => !feedback(group));
  if (invalid.length) { e.preventDefault(); controls(invalid[0])[0].focus(); return; }
  submitButton.disabled = true; submitButton.textContent = 'Submitting…';
});
form.addEventListener('reset', e => {
  e.preventDefault();
  if (!confirm('Clear all registration fields?')) return;
  for (const group of groups) {
    for (const el of controls(group)) {
      if (['checkbox','radio'].includes(el.type)) el.checked = false;
      else el.value = '';
      el.removeAttribute('aria-invalid');
    }
    group.dataset.state = ''; group.querySelector('.error').textContent = '';
  }
  form.querySelector('.alert')?.remove();
  update(); form.elements.fullName.focus();
});
window.addEventListener('pageshow', () => { submitButton.disabled = false; submitButton.textContent = 'Submit registration →'; update(); });
const firstError = groups.find(group => group.dataset.state === 'invalid');
if (firstError) controls(firstError)[0].focus();
update();
