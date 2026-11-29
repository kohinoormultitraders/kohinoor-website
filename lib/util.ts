// "+977 986-2190289" -> "tel:+9779862190289"; "980-4337148" -> "tel:+9779804337148"
export function telHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (!digits) return "#";
  return "tel:" + (digits.startsWith("+") ? digits : "+977" + digits);
}

export function isExternal(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}
