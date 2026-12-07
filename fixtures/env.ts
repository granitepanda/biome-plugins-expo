const k = "EXPO_PUBLIC_API";
export const a = process.env[k]; // expect: no-dynamic-env-var
export const b = process.env["EXPO_PUBLIC_B"]; // expect: no-dynamic-env-var
export const c = process.env.EXPO_PUBLIC_C;   // ok
const { EXPO_PUBLIC_D } = process.env; // expect: no-env-var-destructuring
let { EXPO_PUBLIC_E: e2 } = process.env; // expect: no-env-var-destructuring
export const d = [EXPO_PUBLIC_D, e2];
function f(name: string) { return process.env[name]; } // expect: no-dynamic-env-var
export { f };
