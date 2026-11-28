export const FIELD_TYPES = [
  { type: 'text', label: 'Short Text', description: 'Single line name or title' },
  { type: 'textarea', label: 'Long Text', description: 'Multi-line notes or message' },
  { type: 'email', label: 'Email', description: 'Validates @ email format' },
  { type: 'password', label: 'Password', description: 'Masked password input' },
  { type: 'number', label: 'Number', description: 'Quantity, age, or amount' },
  { type: 'date', label: 'Date', description: 'Pick a calendar date' },
  { type: 'select', label: 'Dropdown', description: 'Pick an option from a list' },
  { type: 'radio', label: 'Single Choice', description: 'Select one card option' },
  { type: 'checkbox', label: 'Checkboxes', description: 'Select multiple items' },
];

export const THEME_COLORS = {
  cobalt: {
    label: 'Electric Cobalt',
    swatch: 'bg-[#1C34EC]',
    button:
      'bg-[#1C34EC] hover:bg-[#162BD4] text-white shadow-[0_12px_28px_-6px_rgba(28,52,236,0.38)]',
    activeBorder: 'border-[#1C34EC] bg-white text-[#1C34EC]',
    checkBadge: 'bg-[#1C34EC] text-white',
    ring: 'border-[#1C34EC]',
  },
  coral: {
    label: 'Terracotta Coral',
    swatch: 'bg-[#E94E3D]',
    button:
      'bg-[#E94E3D] hover:bg-[#D64131] text-white shadow-[0_12px_28px_-6px_rgba(233,78,61,0.35)]',
    activeBorder: 'border-[#E94E3D] bg-white text-[#E94E3D]',
    checkBadge: 'bg-[#E94E3D] text-white',
    ring: 'border-[#E94E3D]',
  },
  ink: {
    label: 'Studio Ink',
    swatch: 'bg-[#18181B]',
    button:
      'bg-[#18181B] hover:bg-black text-white shadow-[0_12px_24px_-6px_rgba(24,24,27,0.28)]',
    activeBorder: 'border-[#18181B] bg-white text-[#18181B]',
    checkBadge: 'bg-[#18181B] text-white',
    ring: 'border-[#18181B]',
  },
  emerald: {
    label: 'Sage Emerald',
    swatch: 'bg-emerald-600',
    button:
      'bg-emerald-600 hover:bg-emerald-700 text-white shadow-[0_12px_24px_-6px_rgba(5,150,105,0.32)]',
    activeBorder: 'border-emerald-600 bg-white text-emerald-700',
    checkBadge: 'bg-emerald-600 text-white',
    ring: 'border-emerald-600',
  },
};

export const BORDER_STYLES = {
  rounded: {
    label: 'Rounded',
    card: 'rounded-[28px]',
    input: 'rounded-2xl',
    previewBox: 'rounded-md',
  },
  classic: {
    label: 'Medium',
    card: 'rounded-xl',
    input: 'rounded-lg',
    previewBox: 'rounded-sm',
  },
  subtle: {
    label: 'Subtle',
    card: 'rounded-md',
    input: 'rounded-sm',
    previewBox: 'rounded-[2px]',
  },
  square: {
    label: 'Square',
    card: 'rounded-none',
    input: 'rounded-none',
    previewBox: 'rounded-none',
  },
};

export function createNewField(type) {
  const id = 'field_' + Date.now() + '_' + Math.floor(Math.random() * 1000);

  const labels = {
    text: 'Short Text',
    textarea: 'Message',
    email: 'Email Address',
    password: 'Password',
    number: 'Quantity',
    date: 'Date',
    select: 'Select an option',
    radio: 'Choose one',
    checkbox: 'Select all that apply',
  };

  const placeholders = {
    text: 'Enter text...',
    textarea: 'Write additional notes...',
    email: 'name@example.com',
    password: 'Enter password...',
    number: '1',
    select: 'Select an option',
  };

  let options = [];
  if (type === 'select' || type === 'radio' || type === 'checkbox') {
    options = ['Option 1', 'Option 2', 'Option 3'];
  }

  return {
    id,
    type,
    label: labels[type] || 'Untitled Field',
    placeholder: placeholders[type] || '',
    helperText: '',
    required: true,
    width: 'full',
    options,
  };
}

export const FORM_TEMPLATES = [
  {
    id: 'tpl-contact',
    name: 'Contact Form',
    description: 'Clean contact form with department dropdown and message box.',
    meta: {
      brandName: 'FormCraft',
      subtitle: 'Contact',
      title: 'Get in Touch',
      description: 'Send us a note and our team will reply within one business day.',
      submitLabel: 'Send Message',
      successTitle: 'Message Sent!',
      successMessage: 'Thank you for reaching out. We have recorded your message.',
      accentColor: 'cobalt',
      borderStyle: 'rounded',
    },
    fields: [
      {
        id: 'cnt_name',
        type: 'text',
        label: 'Full Name',
        placeholder: 'John Doe',
        helperText: '',
        required: true,
        width: 'half',
        options: [],
      },
      {
        id: 'cnt_email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'john@example.com',
        helperText: '',
        required: true,
        width: 'half',
        options: [],
      },
      {
        id: 'cnt_department',
        type: 'select',
        label: 'Department',
        placeholder: 'Select department',
        helperText: '',
        required: true,
        width: 'full',
        options: ['General Inquiry', 'Design Services', 'Support'],
      },
      {
        id: 'cnt_topic',
        type: 'radio',
        label: 'Reason for Contact',
        placeholder: '',
        helperText: '',
        required: true,
        width: 'full',
        options: ['Project Quote', 'Question', 'Other'],
      },
      {
        id: 'cnt_message',
        type: 'textarea',
        label: 'Your Message',
        placeholder: 'Describe what you need help with...',
        helperText: '',
        required: true,
        width: 'full',
        options: [],
      },
    ],
  },
  {
    id: 'tpl-feedback',
    name: 'Client Feedback',
    description: 'Collect ratings, highlights, and written suggestions.',
    meta: {
      brandName: 'FormCraft',
      subtitle: 'Feedback',
      title: 'Client Feedback',
      description: 'Share how our recent project felt for your team.',
      submitLabel: 'Submit Feedback',
      successTitle: 'Thank you for your feedback!',
      successMessage: 'Your response has been submitted successfully.',
      accentColor: 'cobalt',
      borderStyle: 'rounded',
    },
    fields: [
      {
        id: 'f_client_name',
        type: 'text',
        label: 'Your Name',
        placeholder: 'Priya Sharma',
        helperText: '',
        required: true,
        width: 'half',
        options: [],
      },
      {
        id: 'f_client_email',
        type: 'email',
        label: 'Work Email',
        placeholder: 'priya@example.com',
        helperText: '',
        required: true,
        width: 'half',
        options: [],
      },
      {
        id: 'f_experience',
        type: 'radio',
        label: 'Overall Experience',
        placeholder: '',
        helperText: '',
        required: true,
        width: 'full',
        options: ['Excellent', 'Good', 'Poor'],
      },
      {
        id: 'f_highlights',
        type: 'checkbox',
        label: 'What stood out most?',
        placeholder: '',
        helperText: '',
        required: false,
        width: 'full',
        options: ['Clean Design', 'Clear Communication', 'Fast Delivery'],
      },
      {
        id: 'f_notes',
        type: 'textarea',
        label: 'Additional Comments',
        placeholder: 'Write your message...',
        helperText: '',
        required: false,
        width: 'full',
        options: [],
      },
    ],
  },
  {
    id: 'tpl-blank',
    name: 'Blank Form',
    description: 'Start fresh with an empty canvas.',
    meta: {
      brandName: 'FormCraft',
      subtitle: 'Custom Form',
      title: 'Untitled Form',
      description: 'Add your own fields from the palette on the left.',
      submitLabel: 'Submit Form',
      successTitle: 'Submission Confirmed!',
      successMessage: 'Your form response has been recorded cleanly.',
      accentColor: 'cobalt',
      borderStyle: 'rounded',
    },
    fields: [],
  },
];
