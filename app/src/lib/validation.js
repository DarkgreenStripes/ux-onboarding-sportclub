// Pure validation shared by pages. No component imports this file.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function normalizeEmail(value = '') {
  return value.trim().toLowerCase()
}

export function isFutureDate(value = '') {
  const match = value.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/)
  if (!match) return false
  const [, dd, mm, yyyy] = match
  const picked = new Date(Number(yyyy), Number(mm) - 1, Number(dd))
  if (picked.getDate() !== Number(dd) || picked.getMonth() !== Number(mm) - 1) return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return picked > today
}

export function validateLinkRequest({ email, terms }) {
  return {
    email: EMAIL.test(email.trim()) ? null : 'Enter a valid email address.',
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
  const email = normalizeEmail(values.email)
  const duplicate = users.some(
    (user) => user.id !== editingId && normalizeEmail(user.email) === email,
  )
  const joinDate = values.joinDate.trim()

  return {
    name: values.name.trim() ? null : 'Name cannot be empty.',
    lastName: values.lastName.trim() ? null : 'Last name cannot be empty.',
    email: !EMAIL.test(email) || duplicate ? 'Invalid email; already used.' : null,
    joinDate: !joinDate
      ? 'Select a join date.'
      : isFutureDate(joinDate)
        ? 'Join date cannot be in the future.'
        : null,
    role: values.role ? null : 'Select a role.',
  }
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
