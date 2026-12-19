// Pure validation shared by pages. No component imports this file.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateLinkRequest({ email, terms }) {
  return {
    email: EMAIL.test(email) ? null : 'Enter a valid email address.',
    terms: terms ? null : 'You must accept the Terms & Conditions.',
  }
}

export function validatePassword(password) {
  return password.length >= 20 ? null : 'Password must be at least 20 characters.'
}

export function validateClubName(name) {
  return name.trim() ? null : 'Club name is required.'
}

export function validateUser(values, users = [], editingId = null) {
  const duplicate = users.some(
    (user) => user.id !== editingId && user.email.toLowerCase() === values.email.trim().toLowerCase(),
  )
  return {
    name: values.name.trim() ? null : 'Name cannot be empty.',
    lastName: values.lastName.trim() ? null : 'Last name cannot be empty.',
    email: !EMAIL.test(values.email) || duplicate ? 'Invalid email; already used.' : null,
    joinDate: values.joinDate.trim() ? null : 'Select a join date.',
    role: values.role ? null : 'Select a role.',
  }
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
