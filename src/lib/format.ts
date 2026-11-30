/** South African VAT rate, used only to back VAT out of the refill estimate. */
export const VAT_RATE = 0.15

export function formatZar(amount: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/** Catalogue prices include VAT; this returns the VAT-exclusive amount. */
export function exVat(amountInclVat: number) {
  return amountInclVat / (1 + VAT_RATE)
}
