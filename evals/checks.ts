export type Check = {
  name: string;
  passes: (output: string, input: string) => boolean;
};

export type EvalCase = {
  name: string;
  input: string;
  checks: Check[];
};

export function contains(text: string): Check {
  return { name: `contains ${JSON.stringify(text)}`, passes: (output) => output.includes(text) };
}

export function notContains(text: string): Check {
  return { name: `does not contain ${JSON.stringify(text)}`, passes: (output) => !output.includes(text) };
}

export function matches(pattern: RegExp): Check {
  return { name: `matches ${pattern}`, passes: (output) => pattern.test(output) };
}

export function notMatches(pattern: RegExp, name: string): Check {
  return { name, passes: (output) => !pattern.test(output) };
}

export function unchanged(): Check {
  return { name: "returns the input unchanged", passes: (output, input) => output.trim() === input.trim() };
}
