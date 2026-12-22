export function whatsappUrl(number: string, message: string): string | null {
  const digits = number.trim();
  if (!/^[1-9]\d{9,14}$/.test(digits)) return null;
  return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
}
export function bookingMessage(modality: string) {
  return `Olá, Thaís! Gostaria de saber mais sobre o atendimento ${modality} e consultar os horários disponíveis.`;
}
export function safeInstagram(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["instagram.com", "www.instagram.com"].includes(url.hostname) && url.pathname.length > 1 ? url.href : null;
  } catch { return null; }
}
