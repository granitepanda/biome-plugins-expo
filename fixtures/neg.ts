export const x = (({ a }) => a)(Object.assign({}, process.env));
const { a: z } = wrap(process.env); export { z };
declare function wrap(x: unknown): any;
