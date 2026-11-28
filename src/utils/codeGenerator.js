import { BORDER_STYLES, THEME_COLORS } from '../data/formTemplates';

function safeJsx(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\{/g, '&#123;')
    .replace(/\}/g, '&#125;');
}

function safeHtml(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateReactCode(formMeta, fields) {
  const theme = THEME_COLORS[formMeta.accentColor] || THEME_COLORS.cobalt;
  const borderStyle = BORDER_STYLES[formMeta.borderStyle] || BORDER_STYLES.rounded;

  const cleanFields = fields.map((field) => ({
    id: field.id,
    type: field.type,
    label: field.label,
    placeholder: field.placeholder || '',
    helperText: field.helperText || '',
    required: Boolean(field.required),
    width: field.width === 'half' ? 'half' : 'full',
    options: Array.isArray(field.options) ? field.options : [],
  }));

  const fieldsJson = JSON.stringify(cleanFields, null, 2);
  const title = safeJsx(formMeta.title || 'Contact Form');
  const description = safeJsx(formMeta.description || '');
  const submitLabel = safeJsx(formMeta.submitLabel || 'Submit');
  const successTitle = safeJsx(formMeta.successTitle || 'Submitted!');
  const successMessage = safeJsx(formMeta.successMessage || 'Thank you for your submission.');

  return `import { useState } from 'react';

const FORM_FIELDS = ${fieldsJson};

function buildInitialValues() {
  const initial = {};
  FORM_FIELDS.forEach((field) => {
    initial[field.id] = field.type === 'checkbox' ? [] : '';
  });
  return initial;
}

function validateField(field, value) {
  if (field.required) {
    if (field.type === 'checkbox' && (!Array.isArray(value) || value.length === 0)) {
      return 'Please select at least one option.';
    }
    if (field.type !== 'checkbox' && String(value || '').trim() === '') {
      return field.label + ' is required.';
    }
  }
  const text = String(value || '').trim();
  if (field.type === 'email' && text && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text)) {
    return 'Please enter a valid email address.';
  }
  if (field.type === 'number' && text && isNaN(Number(text))) {
    return 'Please enter a valid number.';
  }
  return '';
}

export default function GeneratedForm() {
  const [values, setValues] = useState(buildInitialValues);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(id, newValue) {
    setValues({ ...values, [id]: newValue });
    setErrors({ ...errors, [id]: '' });
  }

  function handleCheckboxToggle(id, option) {
    const current = Array.isArray(values[id]) ? values[id] : [];
    const updated = current.includes(option)
      ? current.filter((item) => item !== option)
      : [...current, option];
    handleChange(id, updated);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = {};
    FORM_FIELDS.forEach((field) => {
      const msg = validateField(field, values[field.id]);
      if (msg) nextErrors[field.id] = msg;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    console.log('Form values:', values); // TODO: send these values to your API here
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#E7EDFC] px-4 py-10 flex items-start justify-center">
        <div className="w-full max-w-[680px] ${borderStyle.card} bg-[#FAF8F4] border border-white p-8 text-center shadow-xl space-y-4">
          <h2 className="text-2xl font-bold text-[#18181B]">${successTitle}</h2>
          <p className="text-sm text-[#71717A]">${successMessage}</p>
          <button
            type="button"
            onClick={() => {
              setValues(buildInitialValues());
              setErrors({});
              setSubmitted(false);
            }}
            className="px-5 py-2.5 text-xs font-semibold text-[#18181B] bg-white border border-[#E6E3DC] ${borderStyle.input}"
          >
            Reset Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E7EDFC] px-4 py-10 flex items-start justify-center">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-[760px] ${borderStyle.card} bg-[#FAF8F4] border border-white p-6 sm:p-10 shadow-xl space-y-5"
      >
        <div>
          <h1 className="text-xl font-bold text-[#18181B]">${title}</h1>
          ${description ? `<p className="text-xs text-[#71717A] mt-1">${description}</p>` : ''}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FORM_FIELDS.map((field) => {
            const colSpan = field.width === 'full' ? 'sm:col-span-2' : 'sm:col-span-1';
            const value = values[field.id];
            const error = errors[field.id];

            return (
              <div key={field.id} className={\`\${colSpan} space-y-1.5\`}>
                <label htmlFor={\`field-\${field.id}\`} className="block text-xs font-medium text-[#71717A]">
                  {field.label}
                  {field.required && <span className="text-[#E94E3D] ml-0.5">*</span>}
                </label>

                {field.type === 'textarea' && (
                  <textarea
                    id={\`field-\${field.id}\`}
                    rows={3}
                    value={value || ''}
                    placeholder={field.placeholder}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]"
                  />
                )}

                {field.type === 'select' && (
                  <select
                    id={\`field-\${field.id}\`}
                    value={value || ''}
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="w-full h-12 px-4 text-sm bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]"
                  >
                    <option value="">{field.placeholder || 'Select...'}</option>
                    {field.options.map((opt, idx) => (
                      <option key={idx} value={opt}>{opt}</option>
                    ))}
                  </select>
                )}

                {field.type === 'radio' && (
                  <div role="radiogroup" className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {field.options.map((opt, idx) => {
                      const isSelected = value === opt;
                      return (
                        <button
                          key={idx}
                          type="button"
                          role="radio"
                          aria-checked={isSelected}
                          onClick={() => handleChange(field.id, opt)}
                          className={\`h-11 px-3 border ${borderStyle.input} text-xs font-semibold \${
                            isSelected ? ${JSON.stringify(theme.activeBorder + ' border-[1.5px]')} : 'bg-white border-[#E6E3DC] text-[#52525B]'
                          }\`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {field.type === 'checkbox' && (
                  <div className="space-y-2">
                    {field.options.map((opt, idx) => {
                      const isChecked = Array.isArray(value) && value.includes(opt);
                      return (
                        <label key={idx} className="flex items-center gap-2.5 px-4 py-2.5 bg-white border border-[#E6E3DC] ${borderStyle.input} text-sm cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleCheckboxToggle(field.id, opt)}
                          />
                          <span>{opt}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {['text', 'email', 'number', 'password', 'date'].includes(field.type) && (
                  <input
                    id={\`field-\${field.id}\`}
                    type={field.type}
                    value={value || ''}
                    placeholder={field.placeholder}
                    autoComplete={
                      field.type === 'email'
                        ? 'email'
                        : field.type === 'password'
                          ? 'current-password'
                          : undefined
                    }
                    onChange={(e) => handleChange(field.id, e.target.value)}
                    className="w-full h-12 px-4 text-sm bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]"
                  />
                )}

                {error && <p className="text-xs text-[#E94E3D]">{error}</p>}
                {!error && field.helperText && (
                  <p className="text-[11px] text-[#71717A]">{field.helperText}</p>
                )}
              </div>
            );
          })}
        </div>

        <button
          type="submit"
          className={\`w-full h-14 px-6 text-sm font-semibold ${borderStyle.input} flex items-center justify-center text-center ${theme.button}\`}
        >
          ${submitLabel}
        </button>
      </form>
    </div>
  );
}
`;
}

function buildHtmlField(field, borderStyle) {
  const colSpan = field.width === 'full' ? 'sm:col-span-2' : 'sm:col-span-1';
  const id = safeHtml(field.id);
  const label = safeHtml(field.label);
  const placeholder = safeHtml(field.placeholder || '');
  const helper = safeHtml(field.helperText || '');
  const requiredAttr = field.required ? 'required' : '';
  const requiredStar = field.required ? '<span class="text-[#E94E3D] ml-0.5">*</span>' : '';
  const options = Array.isArray(field.options) ? field.options : [];

  let inputHtml = '';

  if (field.type === 'textarea') {
    inputHtml = `<textarea id="field-${id}" name="${id}" rows="3" placeholder="${placeholder}" ${requiredAttr} class="w-full px-4 py-3 text-sm text-[#18181B] bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]"></textarea>`;
  } else if (field.type === 'select') {
    const optionsHtml = options
      .map((opt) => `<option value="${safeHtml(opt)}">${safeHtml(opt)}</option>`)
      .join('\n              ');
    inputHtml = `<select id="field-${id}" name="${id}" ${requiredAttr} class="w-full h-12 px-4 text-sm text-[#18181B] bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]">
              <option value="">${placeholder || 'Select...'}</option>
              ${optionsHtml}
            </select>`;
  } else if (field.type === 'radio') {
    const radioHtml = options
      .map(
        (opt) => `<label class="h-11 px-3 bg-white border border-[#E6E3DC] ${borderStyle.input} text-xs font-semibold text-[#52525B] flex items-center justify-center gap-2 cursor-pointer">
                <input type="radio" name="${id}" value="${safeHtml(opt)}" ${requiredAttr} />
                <span>${safeHtml(opt)}</span>
              </label>`
      )
      .join('\n              ');
    inputHtml = `<div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              ${radioHtml}
            </div>`;
  } else if (field.type === 'checkbox') {
    const checkHtml = options
      .map(
        (opt) => `<label class="flex items-center gap-2.5 px-4 py-2.5 bg-white border border-[#E6E3DC] ${borderStyle.input} cursor-pointer text-sm text-[#52525B]">
                <input type="checkbox" name="${id}" value="${safeHtml(opt)}"${field.required ? ` data-required="true" data-label="${label}"` : ''} class="w-4 h-4 rounded border-[#D4D4D8]" />
                <span>${safeHtml(opt)}</span>
              </label>`
      )
      .join('\n              ');
    inputHtml = `<div class="space-y-2">
              ${checkHtml}
            </div>`;
  } else {
    const allowedTypes = ['text', 'email', 'number', 'password', 'date'];
    const inputType = allowedTypes.includes(field.type) ? field.type : 'text';
    const autocompleteAttr =
      inputType === 'email'
        ? ' autocomplete="email"'
        : inputType === 'password'
          ? ' autocomplete="current-password"'
          : '';
    inputHtml = `<input id="field-${id}" name="${id}" type="${inputType}" placeholder="${placeholder}"${autocompleteAttr} ${requiredAttr} class="w-full h-12 px-4 text-sm text-[#18181B] bg-white border border-[#E6E3DC] ${borderStyle.input} focus:outline-none focus:border-[#1C34EC]" />`;
  }

  return `          <div class="${colSpan} space-y-1.5">
            <label for="field-${id}" class="block text-xs font-medium text-[#71717A]">
              ${label}${requiredStar}
            </label>
            ${inputHtml}
            ${helper ? `<p class="text-[11px] text-[#71717A]">${helper}</p>` : ''}
          </div>`;
}

export function generateHtmlCode(formMeta, fields) {
  const theme = THEME_COLORS[formMeta.accentColor] || THEME_COLORS.cobalt;
  const borderStyle = BORDER_STYLES[formMeta.borderStyle] || BORDER_STYLES.rounded;

  const fieldsHtml = fields
    .map((field) => buildHtmlField(field, borderStyle))
    .join('\n');

  const title = safeHtml(formMeta.title || 'Contact Form');
  const description = safeHtml(formMeta.description || '');
  const submitLabel = safeHtml(formMeta.submitLabel || 'Submit');
  const successTitle = safeHtml(formMeta.successTitle || 'Submitted!');
  const successMessage = safeHtml(formMeta.successMessage || 'Thank you for your submission.');

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title}</title>
    <!-- Tailwind CDN is for quick demos only. Use a proper Tailwind build in production. -->
    <script src="https://cdn.tailwindcss.com"></script>
  </head>
  <body class="min-h-screen bg-[#E7EDFC] text-[#18181B] px-4 py-10 flex items-start justify-center">
    <main class="w-full max-w-[760px] bg-[#FAF8F4] border border-white shadow-xl ${borderStyle.card} p-6 sm:p-10">
      <form id="generated-form" class="space-y-5">
        <div>
          <h1 class="text-xl font-bold text-[#18181B]">${title}</h1>
          ${description ? `<p class="text-xs text-[#71717A] mt-1">${description}</p>` : ''}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
${fieldsHtml}
        </div>

        <button type="submit" class="w-full h-14 px-6 text-sm font-semibold ${borderStyle.input} flex items-center justify-center text-center ${theme.button}">
          ${submitLabel}
        </button>
      </form>

      <div id="form-success" class="hidden py-6 text-center space-y-3">
        <h2 class="text-2xl font-bold text-[#18181B]">${successTitle}</h2>
        <p class="text-sm text-[#71717A]">${successMessage}</p>
      </div>
    </main>

    <script>
      document.getElementById('generated-form').addEventListener('submit', function (e) {
        e.preventDefault();
        if (!this.checkValidity()) {
          this.reportValidity();
          return;
        }
        var requiredCheckboxes = this.querySelectorAll('input[type="checkbox"][data-required="true"]');
        var checkedGroups = {};
        for (var i = 0; i < requiredCheckboxes.length; i++) {
          var cb = requiredCheckboxes[i];
          if (!checkedGroups[cb.name]) {
            checkedGroups[cb.name] = {
              label: cb.getAttribute('data-label') || cb.name,
              checked: false,
            };
          }
          if (cb.checked) {
            checkedGroups[cb.name].checked = true;
          }
        }
        var groupNames = Object.keys(checkedGroups);
        for (var j = 0; j < groupNames.length; j++) {
          var group = checkedGroups[groupNames[j]];
          if (!group.checked) {
            alert('Please select at least one option for: ' + group.label);
            return;
          }
        }
        this.classList.add('hidden');
        document.getElementById('form-success').classList.remove('hidden');
      });
    </script>
  </body>
</html>
`;
}
