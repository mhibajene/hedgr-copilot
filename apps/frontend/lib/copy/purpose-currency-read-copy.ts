export const PURPOSE_RATE_GLANCE_DIFFERENT = "This portion is shown at today's daily rate, compared with the daily rate at your last visit.";
export const PURPOSE_RATE_GLANCE_SAME = "This portion is shown at today's daily rate, the same daily rate as at your last visit.";
export const PURPOSE_RATE_DIALOG_FIRST = 'You chose a reason for this portion.';

export function purposeSameRateText(usd: string, local: string, earlierDate: string, date: string): string {
  return `The same ${usd} shows as ${local} at the ${earlierDate} rate and at the ${date} rate, because the two daily rates are the same.`;
}
