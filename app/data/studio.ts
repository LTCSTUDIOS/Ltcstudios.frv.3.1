export const studioRate = 40;
export const minimumStudioHours = 2;

export function studioPrice(hours: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency", currency: "EUR", maximumFractionDigits: 2,
  }).format(hours * studioRate);
}

export function validStudioHours(hours: number) {
  return Number.isSafeInteger(hours) && hours >= minimumStudioHours;
}
