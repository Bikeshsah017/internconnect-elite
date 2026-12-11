const domains = require('./catalog').map(([name]) => name);
const phonePattern = String.raw`(?=(?:\D*\d){7,15}\D*$)\+?[0-9][0-9 ()\-]*|(?=(?:\D*\d){7,15}\D*$)\([0-9]+\)[0-9 \-]*`;
const sections = [
  {
    title: 'Personal information',
    icon: 'person',
    fields: [
      {
        name: 'fullName',
        label: 'Full name',
        min: 2,
        max: 100,
        placeholder: 'Alex Morgan',
      },
      {
        name: 'email',
        label: 'Email address',
        type: 'email',
        max: 254,
        placeholder: 'alex@example.com',
      },
      {
        name: 'phone',
        label: 'Phone number',
        type: 'tel',
        optional: true,
        max: 32,
        placeholder: '+1 202 555 0142',
      },
    ],
  },
  {
    title: 'Education',
    icon: 'book',
    fields: [
      {
        name: 'college',
        label: 'College or university',
        max: 160,
        placeholder: 'Northbridge University',
      },
      {
        name: 'course',
        label: 'Degree or course',
        options: [
          'BSc',
          'BTech / BE',
          'BCA',
          'BA / BFA',
          'MSc / MCA',
          'Diploma',
          'Other',
        ],
      },
      {
        name: 'specialization',
        label: 'Specialization',
        max: 120,
        placeholder: 'Computer science',
      },
      {
        name: 'year',
        label: 'Current academic year',
        options: ['Year 1', 'Year 2', 'Year 3', 'Year 4', 'Year 5 or above'],
      },
    ],
  },
  {
    title: 'Internship preferences',
    icon: 'case',
    fields: [
      { name: 'domain', label: 'Internship domain', options: domains },
      {
        name: 'focus',
        label: 'Domain focus',
        optional: true,
        max: 120,
        placeholder: 'An area you want to explore',
      },
      {
        name: 'experience',
        label: 'Experience level',
        options: ['Beginner', 'Intermediate', 'Advanced'],
      },
      {
        name: 'duration',
        label: 'Preferred duration',
        options: ['4 weeks', '8 weeks', '12 weeks', '6 months'],
      },
      {
        name: 'hours',
        label: 'Available hours per week',
        type: 'number',
        placeholder: '10',
        max: 2,
      },
      {
        name: 'mode',
        label: 'Preferred work mode',
        type: 'radio',
        options: ['Remote', 'Hybrid', 'On-site'],
      },
    ],
  },
  {
    title: 'Technical skills',
    icon: 'code-slash',
    fields: [
      {
        name: 'skills',
        label: 'Technical skills',
        type: 'checkbox',
        options: [
          'HTML',
          'CSS',
          'JavaScript',
          'Node.js',
          'Python',
          'SQL',
          'Figma',
          'Git',
        ],
      },
    ],
  },
  {
    title: 'Additional information',
    icon: 'link',
    fields: [
      {
        name: 'motivation',
        label: 'Motivation statement',
        type: 'textarea',
        min: 20,
        max: 500,
        placeholder:
          'What would you like to learn or build during this internship?',
      },
      {
        name: 'github',
        label: 'GitHub profile URL',
        type: 'url',
        optional: true,
        max: 500,
        placeholder: 'https://github.com/example',
      },
      {
        name: 'portfolio',
        label: 'Portfolio URL',
        type: 'url',
        optional: true,
        max: 500,
        placeholder: 'https://example.com',
      },
    ],
  },
  {
    title: 'Terms and confirmation',
    icon: 'check-circle',
    fields: [
      {
        name: 'terms',
        label:
          'I agree to use fictional information in this local demonstration.',
        type: 'terms',
      },
    ],
  },
];
const fields = sections.flatMap((section) => section.fields);

function validUrl(value) {
  try {
    const url = new URL(value);
    return (
      /^https?:\/\//i.test(value) && Boolean(url.hostname) && !/\s/.test(value)
    );
  } catch {
    return false;
  }
}

function fieldError(field, value) {
  if (field.name === 'skills') {
    if (
      !value.length ||
      value.some((skill) => !field.options.includes(skill)) ||
      new Set(value).size !== value.length
    )
      return 'Choose one or more distinct skills from the list.';
    return '';
  }
  if (!value) return field.optional ? '' : 'Please complete this field.';
  if (field.type === 'terms' && value !== 'accepted')
    return 'Accept the demonstration terms.';
  if (field.options && !field.options.includes(value))
    return 'Choose a listed option.';
  if (value.length < (field.min || 0))
    return 'Enter at least ' + field.min + ' characters.';
  if (value.length > field.max)
    return 'Use ' + field.max + ' characters or fewer.';
  if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return 'Enter a valid email, such as alex@example.com.';
  if (
    field.type === 'tel' &&
    !new RegExp('^(?:' + phonePattern + ')$').test(value)
  )
    return 'Use 7–15 digits with optional spaces, parentheses or hyphens.';
  if (
    field.type === 'number' &&
    (!/^\d+$/.test(value) || +value < 1 || +value > 40)
  )
    return 'Enter a whole number from 1 to 40.';
  if (field.type === 'url' && !validUrl(value))
    return 'Enter a full HTTP or HTTPS URL.';
  return '';
}

function validateRegistration(body) {
  const values = {},
    errors = {};
  if (!body || typeof body !== 'object' || Array.isArray(body)) body = {};
  if (Object.keys(body).some((key) => !fields.some((f) => f.name === key)))
    errors.form = 'The form contained an unexpected field.';
  for (const field of fields) {
    const raw = body[field.name];
    if (field.name === 'skills') {
      const items = raw === undefined ? [] : [].concat(raw);
      const skills = items.map((item) =>
        typeof item === 'string' ? item.trim() : '',
      );
      errors.skills = fieldError(field, skills);
      values.skills = field.options.filter((skill) => skills.includes(skill));
    } else {
      const value = typeof raw === 'string' ? raw.trim() : '';
      errors[field.name] =
        raw !== undefined && typeof raw !== 'string'
          ? 'Enter one value for this field.'
          : fieldError(field, value);
      values[field.name] = value.slice(0, field.max || 160);
    }
    if (!errors[field.name]) delete errors[field.name];
  }
  return { values, errors };
}
module.exports = { sections, fields, validateRegistration, phonePattern };
