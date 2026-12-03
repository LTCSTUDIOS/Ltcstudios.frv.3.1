// Only public Google appointment pages belong here. Calendar IDs and edit links are private.
export function appointmentUrl(value?: string) {
  try {
    const url = new URL(value ?? "");
    if (url.protocol !== "https:" || url.username || url.password || url.port) return;
    const short = url.hostname === "calendar.app.google" && /^\/[\w-]+\/?$/.test(url.pathname);
    const full = url.hostname === "calendar.google.com" &&
      /^\/calendar\/(?:u\/\d+\/)?appointments\/schedules\/[\w-]+\/?$/.test(url.pathname);
    if (short || full) return url.origin + url.pathname;
  } catch { /* Leave assisted booking available until a schedule is configured. */ }
}
