import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Monitor,
  RotateCcw,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { BORDER_STYLES, THEME_COLORS } from '../data/formTemplates';
import { buildInitialValues, validateFieldValue } from '../utils/formHelpers';
import { Logo } from './Logo';

function formatSubmittedAnswer(field, rawValue) {
  if (Array.isArray(rawValue)) {
    return rawValue.length > 0 ? rawValue.join(', ') : 'None';
  }
  if (field.type === 'password' && rawValue) {
    return '••••••••';
  }
  return rawValue ? String(rawValue) : '—';
}

export function PreviewWorkspace({ formMeta, fields, onBackToBuilder }) {
  const [values, setValues] = useState(buildInitialValues(fields));
  const [touched, setTouched] = useState({});
  const [focusedFieldId, setFocusedFieldId] = useState(null);
  const [submittedAnswers, setSubmittedAnswers] = useState(null);
  const [deviceMode, setDeviceMode] = useState('desktop');

  const theme = THEME_COLORS[formMeta.accentColor] || THEME_COLORS.cobalt;
  const borderStyle = BORDER_STYLES[formMeta.borderStyle] || BORDER_STYLES.rounded;

  useEffect(() => {
    setValues(buildInitialValues(fields));
    setTouched({});
    setFocusedFieldId(null);
    setSubmittedAnswers(null);
  }, [fields]);

  function handleChange(fieldId, newValue) {
    setValues({ ...values, [fieldId]: newValue });
  }

  function handleCheckboxToggle(fieldId, option) {
    const currentList = Array.isArray(values[fieldId]) ? values[fieldId] : [];
    const updatedList = currentList.includes(option)
      ? currentList.filter((item) => item !== option)
      : [...currentList, option];

    handleChange(fieldId, updatedList);
    setTouched({ ...touched, [fieldId]: true });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nextTouched = { ...touched };
    let hasError = false;

    fields.forEach((field) => {
      nextTouched[field.id] = true;
      if (validateFieldValue(field, values[field.id]) !== '') {
        hasError = true;
      }
    });

    setTouched(nextTouched);
    setFocusedFieldId(null);

    if (hasError) return;
    setSubmittedAnswers({ ...values });
  }

  function handleReset() {
    setValues(buildInitialValues(fields));
    setTouched({});
    setSubmittedAnswers(null);
    setFocusedFieldId(null);
  }

  const allValid =
    fields.length > 0 &&
    fields.every((field) => validateFieldValue(field, values[field.id]) === '');

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 flex flex-col items-center">
      <div className="w-full max-w-[760px] mb-4 flex justify-end">
        <div className="inline-flex items-center gap-1 p-1 bg-white/75 border border-white rounded-full shadow-xs">
          <button
            type="button"
            onClick={() => setDeviceMode('desktop')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              deviceMode === 'desktop' ? 'bg-[#18181B] text-white' : 'text-[#71717A]'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>1440px</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode('mobile')}
            className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full transition-colors ${
              deviceMode === 'mobile' ? 'bg-[#18181B] text-white' : 'text-[#71717A]'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>390px</span>
          </button>
        </div>
      </div>

      <div
        className={`w-full transition-all duration-200 ${
          deviceMode === 'mobile' ? 'max-w-[390px]' : 'max-w-[760px]'
        }`}
      >
        <div
          className={`overflow-hidden border border-white/80 shadow-[0_24px_60px_-15px_rgba(30,41,59,0.14)] ${borderStyle.card} bg-[#FAF8F4] p-6 sm:p-10`}
        >
          <div className="flex items-center justify-between gap-4 mb-7">
            <div className="flex items-center gap-2.5 text-sm">
              <Logo />
              <span className="font-display font-bold text-[#18181B]">
                {formMeta.brandName || 'FormCraft'}
              </span>
              <span className="text-[#D4D4D8]">|</span>
              <span className="text-xs font-medium text-[#71717A]">
                {formMeta.subtitle || 'Form'}
              </span>
            </div>

            <button
              type="button"
              onClick={onBackToBuilder}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#71717A] hover:text-[#18181B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Builder</span>
            </button>
          </div>

          {submittedAnswers ? (
            <div className="py-4 space-y-6">
              <div className={`${borderStyle.card} bg-white border border-[#E6E3DC] p-7 text-center`}>
                <div
                  className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4 ${theme.checkBadge}`}
                >
                  <Sparkles className="w-7 h-7" />
                </div>

                <p className="text-xs font-mono font-semibold text-[#1C34EC] mb-1">
                  Preview · Submitted
                </p>
                <h2 className="font-display text-2xl font-bold text-[#18181B]">
                  {formMeta.successTitle}
                </h2>
                <p className="text-sm text-[#71717A] mt-2 max-w-md mx-auto">
                  {formMeta.successMessage}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-[#71717A]">Confirmation Details</h3>
                <dl className={`divide-y divide-[#E6E3DC] bg-white border border-[#E6E3DC] ${borderStyle.input} text-sm`}>
                  {fields.map((field) => (
                    <div
                      key={field.id}
                      className="px-4 py-2.5 flex items-center justify-between gap-4"
                    >
                      <dt className="text-xs text-[#71717A]">{field.label}</dt>
                      <dd className="text-xs font-semibold text-[#18181B] text-right">
                        {formatSubmittedAnswer(field, submittedAnswers[field.id])}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold text-[#18181B] bg-white border border-[#E6E3DC] hover:bg-slate-50 ${borderStyle.input}`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Preview</span>
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-xl text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${
                      allValid
                        ? theme.checkBadge
                        : 'border-[1.5px] border-[#18181B] text-[#18181B]'
                    }`}
                  >
                    {allValid ? <Check className="w-4 h-4" /> : '1'}
                  </span>
                  <h1 className="font-display text-lg sm:text-xl font-bold text-[#18181B]">
                    {formMeta.title}
                  </h1>
                </div>
                {formMeta.description && (
                  <p className="text-xs text-[#71717A] pl-10">{formMeta.description}</p>
                )}
              </div>

              {fields.length === 0 ? (
                <div className="p-10 text-center text-sm text-[#71717A] bg-white rounded-2xl border border-[#E6E3DC]">
                  No fields added yet. Switch to Builder to add fields.
                </div>
              ) : (
                <div
                  className={`grid gap-4 ${
                    deviceMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {fields.map((field) => {
                    const colSpan =
                      deviceMode === 'mobile' || field.width === 'full'
                        ? 'sm:col-span-2'
                        : 'sm:col-span-1';

                    const value = values[field.id];
                    const isFocused = focusedFieldId === field.id;
                    const isTouched = Boolean(touched[field.id]);
                    const errorMsg = validateFieldValue(field, value);
                    const showError = !isFocused && isTouched && errorMsg !== '';
                    const hasValue = value && String(value).trim() !== '';
                    const isValidDone = !isFocused && isTouched && errorMsg === '' && hasValue;

                    let inputBorder = 'border-[#E6E3DC] bg-white';
                    if (isFocused) {
                      inputBorder = `${theme.ring} ring-2 ring-[#1C34EC]/12 bg-white`;
                    } else if (showError) {
                      inputBorder = 'border-[#E94E3D] bg-white ring-2 ring-[#E94E3D]/10';
                    }

                    const isBasicInput = ['text', 'email', 'number', 'password', 'date'].includes(
                      field.type
                    );

                    return (
                      <div key={field.id} className={`${colSpan} space-y-1.5`}>
                        <label
                          htmlFor={`preview-${field.id}`}
                          className="block text-xs font-medium text-[#71717A]"
                        >
                          {field.label}
                          {field.required && <span className="text-[#E94E3D] ml-0.5">*</span>}
                        </label>

                        {field.type === 'textarea' && (
                          <textarea
                            id={`preview-${field.id}`}
                            rows={3}
                            value={value || ''}
                            placeholder={field.placeholder}
                            aria-invalid={showError}
                            onFocus={() => setFocusedFieldId(field.id)}
                            onBlur={() => {
                              setFocusedFieldId(null);
                              setTouched({ ...touched, [field.id]: true });
                            }}
                            onChange={(e) => handleChange(field.id, e.target.value)}
                            className={`w-full px-4 py-3 text-sm text-[#18181B] border ${borderStyle.input} transition-colors focus:outline-none ${inputBorder}`}
                          />
                        )}

                        {field.type === 'select' && (
                          <select
                            id={`preview-${field.id}`}
                            value={value || ''}
                            aria-invalid={showError}
                            onFocus={() => setFocusedFieldId(field.id)}
                            onBlur={() => {
                              setFocusedFieldId(null);
                              setTouched({ ...touched, [field.id]: true });
                            }}
                            onChange={(e) => {
                              handleChange(field.id, e.target.value);
                              setTouched({ ...touched, [field.id]: true });
                            }}
                            className={`w-full h-12 px-4 text-sm text-[#18181B] border ${borderStyle.input} transition-colors focus:outline-none ${inputBorder}`}
                          >
                            <option value="">{field.placeholder || 'Select...'}</option>
                            {field.options.map((opt, idx) => (
                              <option key={idx} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        )}

                        {field.type === 'radio' && (
                          <div
                            role="radiogroup"
                            className={`grid gap-2.5 pt-0.5 ${
                              deviceMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-3'
                            }`}
                          >
                            {field.options.map((opt, idx) => {
                              const isSelected = value === opt;
                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  role="radio"
                                  aria-checked={isSelected}
                                  onClick={() => {
                                    handleChange(field.id, opt);
                                    setTouched({ ...touched, [field.id]: true });
                                  }}
                                  className={`h-11 px-3 border ${borderStyle.input} text-xs font-semibold flex items-center justify-center transition-colors ${
                                    isSelected
                                      ? `${theme.activeBorder} border-[1.5px]`
                                      : 'bg-white border-[#E6E3DC] text-[#52525B] hover:border-[#C7C2B8]'
                                  }`}
                                >
                                  <span className="truncate">{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {field.type === 'checkbox' && (
                          <div className="space-y-2 pt-0.5">
                            {field.options.map((opt, idx) => {
                              const isChecked = Array.isArray(value) && value.includes(opt);
                              return (
                                <label
                                  key={idx}
                                  className={`flex items-center gap-2.5 px-4 py-2.5 border ${borderStyle.input} cursor-pointer text-sm transition-colors ${
                                    isChecked
                                      ? `${theme.activeBorder} border-[1.5px] font-medium`
                                      : 'bg-white border-[#E6E3DC] text-[#52525B]'
                                  }`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => handleCheckboxToggle(field.id, opt)}
                                    className="w-4 h-4 rounded border-[#D4D4D8] text-[#1C34EC] focus:ring-[#1C34EC]"
                                  />
                                  <span>{opt}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}

                        {isBasicInput && (
                          <div className="relative">
                            <input
                              id={`preview-${field.id}`}
                              type={field.type}
                              value={value || ''}
                              placeholder={field.placeholder}
                              aria-invalid={showError}
                              autoComplete={
                                field.type === 'email'
                                  ? 'email'
                                  : field.type === 'password'
                                    ? 'current-password'
                                    : undefined
                              }
                              onFocus={() => setFocusedFieldId(field.id)}
                              onBlur={() => {
                                setFocusedFieldId(null);
                                setTouched({ ...touched, [field.id]: true });
                              }}
                              onChange={(e) => handleChange(field.id, e.target.value)}
                              className={`w-full h-12 px-4 ${
                                field.type === 'date' ? 'pr-4' : 'pr-11'
                              } text-sm text-[#18181B] border ${borderStyle.input} transition-colors focus:outline-none ${inputBorder}`}
                            />
                            {isValidDone && field.type !== 'date' && (
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${theme.checkBadge}`}
                              >
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                            )}
                            {showError && field.type !== 'date' && (
                              <AlertCircle className="w-5 h-5 text-[#E94E3D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            )}
                          </div>
                        )}

                        {showError && <p className="text-xs text-[#E94E3D]">{errorMsg}</p>}
                        {!showError && field.helperText && (
                          <p className="text-[11px] text-[#71717A]">{field.helperText}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className={`w-full h-14 px-6 text-sm font-semibold ${borderStyle.input} flex items-center justify-center text-center transition-all ${theme.button}`}
                >
                  <span>{formMeta.submitLabel}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
