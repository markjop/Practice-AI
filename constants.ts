
export const SUPPORTED_LANGUAGES = [
  'JavaScript',
  'TypeScript',
  'Python',
  'Java',
  'Go',
  'Rust',
  'C++',
  'Ruby',
  'PHP',
  'HTML',
  'CSS',
];

export const DEFAULT_CODE_SNIPPET = `function factorial(n) {
  if (n < 0) {
    return "Number must be non-negative";
  }
  if (n == 0) {
    return 1;
  } else {
    // This is a recursive function
    // It could be slow for large numbers
    return n * factorial(n - 1);
  }
}

console.log(factorial(5));
console.log(factorial(10));`;
