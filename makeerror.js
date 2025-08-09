export function makeError(message) {
  console.error("Error:", message);
  return new Error(message);
}
