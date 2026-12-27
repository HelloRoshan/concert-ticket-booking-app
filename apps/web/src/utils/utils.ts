// Convert UTC Date and Time into Local Date and Time
export function UTC2LocalDateTime(date: any) {
    return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(date));
}