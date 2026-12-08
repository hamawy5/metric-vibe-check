/** Payment screens need an account; study screens are available to guests. */
export function requiresAccount(pathname: string) {
  const path = pathname.replace(/\/+$/, "");
  return path === "/subscribe" || path === "/payment-pending";
}