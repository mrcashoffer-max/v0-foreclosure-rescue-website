export const phoneHint = "Enter a phone number with area code, such as (214) 555-0123."

export function isValidPhone(value: string) {
  const number = value.trim().replace(/[().\s-]/g, "")
  return /^(?:1?\d{10}|\+[1-9]\d{7,14})$/.test(number)
}
