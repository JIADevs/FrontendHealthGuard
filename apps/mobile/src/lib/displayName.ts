/**
 * A person's name, or a readable stand-in when they never set one: «maria.perez@x.co» → «Maria perez»
 * instead of the raw, truncated email or «Sin nombre» (QA #171, Flujo 11).
 */
export function displayName(name: string | null | undefined, email: string | null | undefined, fallback = "Sin nombre"): string {
  const own = name?.trim();
  if (own) return own;
  const local = email?.split("@")[0]?.replace(/[._-]+/g, " ").trim();
  return local ? local.charAt(0).toUpperCase() + local.slice(1) : fallback;
}
