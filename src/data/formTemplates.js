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
    id: 'tpl-login',
    name: 'Login Form',
    description: 'Simple login form with email and password.',
    meta: {
      brandName: 'FormCraft',
      subtitle: 'Account',
      title: 'Welcome Back',
      description: 'Enter your email and password to sign in.',
      submitLabel: 'Log In',
      successTitle: 'Logged In!',
      successMessage: 'You have signed in successfully.',
      accentColor: 'cobalt',
      borderStyle: 'rounded',
    },
    fields: [
      {
        id: 'login_email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'name@example.com',
        helperText: '',
        required: true,
        width: 'full',
        options: [],
      },
      {
        id: 'login_password',
        type: 'password',
        label: 'Password',
        placeholder: 'Enter your password',
        helperText: '',
        required: true,
        width: 'full',
        options: [],
      },
    ],
  },
  {
    id: 'tpl-signup',
    name: 'Sign Up Form',
    description: 'Create a new account with name, email, and password.',
    meta: {
      brandName: 'FormCraft',
      subtitle: 'Register',
      title: 'Create Account',
      description: 'Fill in your details below to create a new account.',
      submitLabel: 'Sign Up',
      successTitle: 'Account Created!',
      successMessage: 'Your new account has been registered successfully.',
      accentColor: 'cobalt',
      borderStyle: 'rounded',
    },
    fields: [
      {
        id: 'signup_name',
        type: 'text',
        label: 'Full Name',
        placeholder: 'John Doe',
        helperText: '',
        required: true,
        width: 'full',
        options: [],
      },
      {
        id: 'signup_email',
        type: 'email',
        label: 'Email Address',
        placeholder: 'name@example.com',
        helperText: '',
        required: true,
        width: 'full',
        options: [],
      },
      {
        id: 'signup_password',
        type: 'password',
        label: 'Password',
        placeholder: 'Create a strong password',
        helperText: '',
        required: true,
        width: 'half',
        options: [],
      },
      {
        id: 'signup_confirm_password',
        type: 'password',
        label: 'Confirm Password',
        placeholder: 'Re-enter your password',
        helperText: '',
        required: true,
        width: 'half',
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
