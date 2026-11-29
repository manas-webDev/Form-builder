import {
  AlignLeft,
  ArrowDown,
  ArrowUp,
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  Copy,
  Hash,
  Lock,
  Mail,
  Plus,
  Radio,
  SlidersHorizontal,
  Trash2,
  Type,
} from 'lucide-react';
import {
  BORDER_STYLES,
  FIELD_TYPES,
  FORM_TEMPLATES,
  THEME_COLORS,
} from '../data/formTemplates';

function getFieldIcon(type) {
  const iconClass = 'w-4 h-4 text-[#71717A] shrink-0';

  if (type === 'text') return <Type className={iconClass} />;
  if (type === 'textarea') return <AlignLeft className={iconClass} />;
  if (type === 'email') return <Mail className={iconClass} />;
  if (type === 'password') return <Lock className={iconClass} />;
  if (type === 'number') return <Hash className={iconClass} />;
  if (type === 'date') return <Calendar className={iconClass} />;
  if (type === 'select') return <ChevronDown className={iconClass} />;
  if (type === 'radio') return <Radio className={iconClass} />;
  if (type === 'checkbox') return <CheckSquare className={iconClass} />;

  return <Type className={iconClass} />;
}

export function BuilderWorkspace({
  formMeta,
  fields,
  selectedFieldId,
  onUpdateMeta,
  onSelectField,
  onAddField,
  onUpdateField,
  onDeleteField,
  onDuplicateField,
  onMoveField,
  onLoadTemplate,
}) {
  const selectedField = fields.find((field) => field.id === selectedFieldId) || null;

  function handleOptionChange(index, newText) {
    if (!selectedField) return;
    const updatedOptions = selectedField.options.map((opt, i) => (i === index ? newText : opt));
    onUpdateField(selectedField.id, { options: updatedOptions });
  }

  function handleAddOption() {
    if (!selectedField) return;
    const nextNumber = selectedField.options.length + 1;
    onUpdateField(selectedField.id, {
      options: [...selectedField.options, 'Option ' + nextNumber],
    });
  }

  function handleRemoveOption(index) {
    if (!selectedField || selectedField.options.length <= 1) return;
    const filteredOptions = selectedField.options.filter((_, i) => i !== index);
    onUpdateField(selectedField.id, { options: filteredOptions });
  }

  function handleTemplateClick(template) {
    onLoadTemplate(template);
  }

  const showPlaceholder =
    selectedField &&
    selectedField.type !== 'radio' &&
    selectedField.type !== 'checkbox' &&
    selectedField.type !== 'date';

  const hasOptions =
    selectedField &&
    (selectedField.type === 'select' ||
      selectedField.type === 'radio' ||
      selectedField.type === 'checkbox');

  return (
    <main className="w-full">
      <div className="overflow-hidden shadow-[0_24px_60px_-15px_rgba(30,41,59,0.12)] border border-white/80 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sidebar + Form Canvas */}
        <div className="lg:col-span-8 bg-[#FAF8F4] p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <aside className="md:col-span-5 space-y-5">
            <div className="space-y-2.5">
              <div>
                <h2 className="font-display text-sm font-bold text-[#18181B]">
                  Starter Templates
                </h2>
                <p className="text-xs text-[#71717A]">Switch preset form</p>
              </div>
              <div className="space-y-2">
                {FORM_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleTemplateClick(tpl)}
                    className="w-full text-left px-3.5 py-2.5 rounded-2xl bg-white border border-[#E6E3DC] hover:border-[#1C34EC] transition-colors"
                  >
                    <p className="text-xs font-semibold text-[#18181B]">{tpl.name}</p>
                    <p className="text-[11px] text-[#71717A] line-clamp-1 mt-0.5">
                      {tpl.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="font-display text-sm font-bold text-[#18181B]">
                  Field Components
                </h2>
                <p className="text-xs text-[#71717A]">Click to add onto canvas</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                {FIELD_TYPES.map((item) => (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => onAddField(item.type)}
                    className="w-full text-left px-3.5 py-2.5 rounded-2xl bg-white border border-[#E6E3DC] hover:border-[#1C34EC] transition-colors flex items-center gap-2.5 group"
                  >
                    {getFieldIcon(item.type)}
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#18181B] truncate">{item.label}</p>
                      <p className="hidden xl:block text-[11px] text-[#71717A] truncate">
                        {item.description}
                      </p>
                    </div>
                    <Plus className="w-3.5 h-3.5 text-[#71717A] group-hover:text-[#1C34EC] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="md:col-span-7 space-y-4">
            <h1 className="sr-only">Form Builder Workspace</h1>
            <div className="p-5 bg-white border border-[#E6E3DC] rounded-2xl space-y-3">
              <div>
                <label htmlFor="form-title-input" className="text-[11px] font-medium text-[#71717A]">
                  Form Heading
                </label>
                <input
                  id="form-title-input"
                  type="text"
                  value={formMeta.title}
                  onChange={(e) => onUpdateMeta({ title: e.target.value })}
                  className="w-full mt-1 px-3.5 py-2 font-display text-base font-bold text-[#18181B] bg-[#FAF8F4] border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              <div>
                <label htmlFor="form-desc-input" className="text-[11px] font-medium text-[#71717A]">
                  Form Subtitle
                </label>
                <input
                  id="form-desc-input"
                  type="text"
                  value={formMeta.description}
                  onChange={(e) => onUpdateMeta({ description: e.target.value })}
                  className="w-full mt-1 px-3.5 py-1.5 text-xs text-[#52525B] bg-[#FAF8F4] border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              <div>
                <label htmlFor="form-success-title-input" className="text-[11px] font-medium text-[#71717A]">
                  Preview Success Title
                </label>
                <input
                  id="form-success-title-input"
                  type="text"
                  value={formMeta.successTitle}
                  onChange={(e) => onUpdateMeta({ successTitle: e.target.value })}
                  className="w-full mt-1 px-3.5 py-1.5 text-xs text-[#52525B] bg-[#FAF8F4] border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              <div>
                <label htmlFor="form-success-msg-input" className="text-[11px] font-medium text-[#71717A]">
                  Preview Success Message
                </label>
                <input
                  id="form-success-msg-input"
                  type="text"
                  value={formMeta.successMessage}
                  onChange={(e) => onUpdateMeta({ successMessage: e.target.value })}
                  className="w-full mt-1 px-3.5 py-1.5 text-xs text-[#52525B] bg-[#FAF8F4] border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              <div className="pt-2 border-t border-[#E6E3DC] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-medium text-[#71717A]">Accent:</span>
                  <div className="flex items-center gap-1.5">
                    {Object.keys(THEME_COLORS).map((key) => {
                      const theme = THEME_COLORS[key];
                      const isSelected = (formMeta.accentColor || 'cobalt') === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          aria-label={`Use ${theme.label} theme`}
                          title={theme.label}
                          onClick={() => onUpdateMeta({ accentColor: key })}
                          className={`w-5 h-5 rounded-full ${theme.swatch} transition-transform ${
                            isSelected
                              ? 'ring-2 ring-offset-2 ring-[#18181B] scale-110'
                              : 'opacity-75 hover:opacity-100'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-[#71717A]">Border:</span>
                  {Object.keys(BORDER_STYLES).map((key) => {
                    const style = BORDER_STYLES[key];
                    const isActive = (formMeta.borderStyle || 'rounded') === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onUpdateMeta({ borderStyle: key })}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold border rounded-lg transition-colors ${
                          isActive
                            ? 'border-[#1C34EC] bg-[#EEF2FF] text-[#1C34EC]'
                            : 'border-[#E6E3DC] bg-[#FAF8F4] text-[#52525B] hover:border-[#C7C2B8]'
                        }`}
                      >
                        <span className={`w-3 h-3 border-[1.5px] border-current ${style.previewBox}`} />
                        <span>{style.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl">
              {fields.length === 0 ? (
                <div className="py-14 px-4 text-center border border-dashed border-[#D6D2C9] rounded-2xl bg-white/60">
                  <p className="text-sm font-semibold text-[#18181B]">Your form canvas is empty</p>
                  <p className="text-xs text-[#71717A] mt-1 mb-4">
                    Click any component on the left to build your form.
                  </p>
                  <button
                    type="button"
                    onClick={() => onAddField('text')}
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#1C34EC] hover:bg-[#162BD4] rounded-xl"
                  >
                    + Add First Field
                  </button>
                </div>
              ) : (
                fields.map((field, index) => {
                  const isSelected = field.id === selectedFieldId;
                  const typeInfo = FIELD_TYPES.find((t) => t.type === field.type);
                  const typeName = typeInfo ? typeInfo.label : field.type;
                  const requiredText = field.required ? 'Required' : 'Optional';
                  const widthText = field.width === 'half' ? 'Half' : 'Full';

                  return (
                    <div
                      key={field.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => onSelectField(field.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectField(field.id);
                        }
                      }}
                      className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C34EC] ${
                        isSelected
                          ? 'border-[#1C34EC] ring-2 ring-[#1C34EC]/15'
                          : 'border-[#E6E3DC] hover:border-[#C7C2B8]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <p className="text-[11px] font-medium text-[#71717A] truncate">
                          {typeName} · {requiredText} · {widthText}
                        </p>

                        <div
                          className="flex items-center gap-1 shrink-0"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            disabled={index === 0}
                            onClick={() => onMoveField(index, index - 1)}
                            aria-label="Move up"
                            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#71717A] hover:text-[#18181B] disabled:opacity-30 rounded"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={index === fields.length - 1}
                            onClick={() => onMoveField(index, index + 1)}
                            aria-label="Move down"
                            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#71717A] hover:text-[#18181B] disabled:opacity-30 rounded"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDuplicateField(field.id)}
                            aria-label="Duplicate"
                            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#71717A] hover:text-[#1C34EC] rounded"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteField(field.id)}
                            aria-label="Delete"
                            className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center text-[#71717A] hover:text-[#E94E3D] rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#18181B] truncate">
                            {field.label}
                            {field.required && <span className="text-[#E94E3D] ml-1">*</span>}
                          </p>
                          {field.placeholder && (
                            <p className="text-xs text-[#71717A] truncate mt-0.5">
                              {field.placeholder}
                            </p>
                          )}
                        </div>
                        {field.required && (
                          <span className="w-5 h-5 rounded-full bg-[#1C34EC] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="submit-btn-label" className="text-xs font-medium text-[#71717A]">
                Submit Button Label
              </label>
              <input
                id="submit-btn-label"
                type="text"
                value={formMeta.submitLabel}
                onChange={(e) => onUpdateMeta({ submitLabel: e.target.value })}
                className="px-3.5 py-2 text-xs font-semibold text-[#18181B] bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#1C34EC]"
              />
            </div>
          </section>
        </div>

        {/* Right Panel: Selected Field Properties */}
        <aside className="lg:col-span-4 bg-[#F6D8D2] p-5 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5 pb-3 border-b border-black/10">
            <SlidersHorizontal className="w-4 h-4 text-[#18181B]" />
            <div>
              <h2 className="font-display text-base font-bold text-[#18181B]">
                Field Inspector
              </h2>
              <p className="text-xs text-[#52525B]">
                {selectedField ? 'Edit label, width & options' : 'Pick any field card on the canvas'}
              </p>
            </div>
          </div>

          {!selectedField ? (
            <div className="py-12 text-center text-xs text-[#52525B] space-y-2">
              <p className="font-semibold text-[#18181B]">No field selected</p>
              <p>Click any field card on the left canvas to customize its label, width, or choices.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="prop-label" className="text-xs font-medium text-[#52525B]">
                  Field Label
                </label>
                <input
                  id="prop-label"
                  type="text"
                  value={selectedField.label}
                  onChange={(e) => onUpdateField(selectedField.id, { label: e.target.value })}
                  className="w-full h-11 px-3.5 text-sm bg-white border border-black/10 rounded-2xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              {showPlaceholder && (
                <div className="space-y-1">
                  <label htmlFor="prop-placeholder" className="text-xs font-medium text-[#52525B]">
                    Placeholder
                  </label>
                  <input
                    id="prop-placeholder"
                    type="text"
                    value={selectedField.placeholder}
                    onChange={(e) =>
                      onUpdateField(selectedField.id, { placeholder: e.target.value })
                    }
                    className="w-full h-11 px-3.5 text-sm bg-white border border-black/10 rounded-2xl focus:outline-none focus:border-[#1C34EC]"
                  />
                </div>
              )}

              <div className="space-y-1">
                <label htmlFor="prop-helper" className="text-xs font-medium text-[#52525B]">
                  Helper Text
                </label>
                <input
                  id="prop-helper"
                  type="text"
                  value={selectedField.helperText}
                  onChange={(e) =>
                    onUpdateField(selectedField.id, { helperText: e.target.value })
                  }
                  placeholder="Optional guidance..."
                  className="w-full h-11 px-3.5 text-sm bg-white border border-black/10 rounded-2xl focus:outline-none focus:border-[#1C34EC]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="space-y-1">
                  <label htmlFor="prop-width" className="text-xs font-medium text-[#52525B]">
                    Width
                  </label>
                  <select
                    id="prop-width"
                    value={selectedField.width}
                    onChange={(e) => onUpdateField(selectedField.id, { width: e.target.value })}
                    className="w-full h-11 px-3 text-xs font-medium bg-white border border-black/10 rounded-2xl focus:outline-none focus:border-[#1C34EC]"
                  >
                    <option value="full">Full (100%)</option>
                    <option value="half">Half (50%)</option>
                  </select>
                </div>

                <div className="flex items-end pb-2.5">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#18181B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedField.required}
                      onChange={(e) =>
                        onUpdateField(selectedField.id, { required: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-black/20 text-[#1C34EC] focus:ring-[#1C34EC]"
                    />
                    <span>Required</span>
                  </label>
                </div>
              </div>

              {hasOptions && (
                <div className="pt-3 border-t border-black/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#18181B]">Choice Options</p>
                    <button
                      type="button"
                      onClick={handleAddOption}
                      className="text-xs font-semibold text-[#1C34EC] hover:underline"
                    >
                      + Add Option
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedField.options.map((opt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => handleOptionChange(idx, e.target.value)}
                          className="flex-1 h-10 px-3 text-xs bg-white border border-black/10 rounded-xl focus:outline-none focus:border-[#1C34EC]"
                        />
                        <button
                          type="button"
                          disabled={selectedField.options.length <= 1}
                          onClick={() => handleRemoveOption(idx)}
                          aria-label="Remove option"
                          className="p-1.5 text-[#52525B] hover:text-[#E94E3D] disabled:opacity-30"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                  {new Set(selectedField.options.map((o) => String(o).trim().toLowerCase())).size !==
                    selectedField.options.length && (
                    <p className="text-xs text-[#E94E3D]">Option names should be unique.</p>
                  )}
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
