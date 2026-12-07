"use dom";
export const helper = 1; // expect: use-dom-exports
export function Named() { return <div />; } // expect: use-dom-exports
export default async function Page() { return <div />; } // expect: use-dom-exports
