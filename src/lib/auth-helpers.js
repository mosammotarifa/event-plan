export function getAdminEmails() {
  const raw = process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || "";
  return raw
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function resolveUserRole(user) {
  if (!user) return "customer";

  if (user.role === "admin") {
    return "admin";
  }

  const email = user.email?.trim().toLowerCase();
  if (email && getAdminEmails().includes(email)) {
    return "admin";
  }

  return "customer";
}

export function isAdminUser(user) {
  return resolveUserRole(user) === "admin";
}
