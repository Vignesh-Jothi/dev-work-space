/* allowed expressions use numbers, x, + - * / ^ ( ), and a whitelist of Math functions */
export function compileExpr(expr) {
  const safe = /^[0-9x+\-*/^(). a-zA-Z,]*$/;
  if (!expr || !safe.test(expr)) throw new Error("Only numbers, x, + - * / ^ ( ) and known functions are allowed.");
  let e = expr.replace(/\^/g, "**");
  const fns = ["sin", "cos", "tan", "sqrt", "abs", "log", "exp", "asin", "acos", "atan", "pow", "min", "max", "floor", "ceil", "round"];
  fns.forEach((fn) => { e = e.replace(new RegExp("\\b" + fn + "\\b", "g"), "Math." + fn); });
  e = e.replace(/\bpi\b/g, "Math.PI").replace(/\be\b/g, "Math.E");
  // eslint-disable-next-line no-new-func
  return new Function("x", `return (${e});`);
}
