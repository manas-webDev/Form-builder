import { useEffect, useState } from 'react';
import { BuilderWorkspace } from './components/BuilderWorkspace';
import { CodeExportWorkspace } from './components/CodeExportWorkspace';
import { PreviewWorkspace } from './components/PreviewWorkspace';
import { TopBar } from './components/TopBar';
import { createNewField, FORM_TEMPLATES } from './data/formTemplates';

const SESSION_KEY = 'formcraft_saved_form';

function getInitialForm(blankTemplate) {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (
        parsed &&
        Array.isArray(parsed.fields) &&
        parsed.fields.every(
          (field) =>
            field &&
            typeof field === 'object' &&
            field.id &&
            field.type &&
            Array.isArray(field.options)
        )
      ) {
        return {
          meta: { ...blankTemplate.meta, ...(parsed.meta || {}) },
          fields: parsed.fields,
        };
      }
    }
  } catch (err) {
    // fallback to blank template
  }

  return {
    meta: blankTemplate.meta,
    fields: blankTemplate.fields,
  };
}

export default function App() {
  const blankTemplate = FORM_TEMPLATES.find((t) => t.id === 'tpl-blank') || FORM_TEMPLATES[0];
  const initialForm = getInitialForm(blankTemplate);

  const [activeTab, setActiveTab] = useState('builder');
  const [formMeta, setFormMeta] = useState(initialForm.meta);
  const [fields, setFields] = useState(initialForm.fields);
  const [selectedFieldId, setSelectedFieldId] = useState(
    initialForm.fields.length > 0 ? initialForm.fields[0].id : null
  );

  // Keep current work on refresh, but reset to Blank Form when tab is closed
  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ meta: formMeta, fields }));
    } catch (err) {
      // ignore storage errors
    }
  }, [formMeta, fields]);

  function handleUpdateMeta(changes) {
    setFormMeta({ ...formMeta, ...changes });
  }

  function handleAddField(fieldType) {
    const newField = createNewField(fieldType);
    setFields([...fields, newField]);
    setSelectedFieldId(newField.id);
  }

  function handleUpdateField(fieldId, changes) {
    setFields(
      fields.map((field) => (field.id === fieldId ? { ...field, ...changes } : field))
    );
  }

  function handleDeleteField(fieldId) {
    const remaining = fields.filter((f) => f.id !== fieldId);
    setFields(remaining);

    if (selectedFieldId === fieldId) {
      setSelectedFieldId(remaining.length > 0 ? remaining[0].id : null);
    }
  }

  function handleDuplicateField(fieldId) {
    const index = fields.findIndex((f) => f.id === fieldId);
    if (index === -1) return;

    const original = fields[index];
    const copy = {
      ...original,
      id: 'field_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      label: original.label + ' (Copy)',
      options: [...original.options],
    };

    const updated = [...fields];
    updated.splice(index + 1, 0, copy);
    setFields(updated);
    setSelectedFieldId(copy.id);
  }

  function handleMoveField(fromIndex, toIndex) {
    if (toIndex < 0 || toIndex >= fields.length) return;

    const updated = [...fields];
    const temp = updated[fromIndex];
    updated[fromIndex] = updated[toIndex];
    updated[toIndex] = temp;
    setFields(updated);
  }

  function handleLoadTemplate(template) {
    setFormMeta(template.meta);
    setFields(template.fields);
    setSelectedFieldId(template.fields.length > 0 ? template.fields[0].id : null);
  }

  return (
    <div className="min-h-screen text-[#18181B] flex flex-col">
      <TopBar activeTab={activeTab} onChangeTab={setActiveTab} />

      <div className="flex-1">
        {activeTab === 'builder' && (
          <BuilderWorkspace
            formMeta={formMeta}
            fields={fields}
            selectedFieldId={selectedFieldId}
            onUpdateMeta={handleUpdateMeta}
            onSelectField={setSelectedFieldId}
            onAddField={handleAddField}
            onUpdateField={handleUpdateField}
            onDeleteField={handleDeleteField}
            onDuplicateField={handleDuplicateField}
            onMoveField={handleMoveField}
            onLoadTemplate={handleLoadTemplate}
          />
        )}

        {activeTab === 'preview' && (
          <PreviewWorkspace
            formMeta={formMeta}
            fields={fields}
            onBackToBuilder={() => setActiveTab('builder')}
          />
        )}

        {activeTab === 'export' && (
          <CodeExportWorkspace formMeta={formMeta} fields={fields} />
        )}
      </div>
    </div>
  );
}
