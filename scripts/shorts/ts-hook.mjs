// Lets the shorts scripts import the site's .ts data modules (extensionless relative imports) with
// Node's built-in type stripping, so no TS toolchain or node_modules are needed.
export async function resolve(spec, ctx, next) {
  try {
    return await next(spec, ctx);
  } catch (e) {
    if (spec.startsWith(".") && !/\.[cm]?[jt]sx?$/.test(spec)) return next(`${spec}.ts`, ctx);
    throw e;
  }
}
