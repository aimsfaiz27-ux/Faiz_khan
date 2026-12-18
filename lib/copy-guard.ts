/**
 * Enforces the strict copy rule across dynamic text such as chatbot outputs:
 * no commas, no dashes of any kind, and no quotation marks or apostrophes.
 */
export function sanitizeCopyText(input: string): string {
  return input
    .replace(/['’‘`"“”]/g, "")
    .replace(/[—–−-]/g, " ")
    .replace(/,\s*/g, " and ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
