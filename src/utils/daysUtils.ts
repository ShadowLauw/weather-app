//from https://open-meteo.com/en/docs?#weather_variable_documentation
export function getEmotePath(
  weatherCode: number | undefined
): string | undefined {
  if (weatherCode === undefined) return undefined;
  switch (weatherCode) {
    case 0:
    case 1:
      return "src/assets/icon-sunny.webp";
    case 2:
      return "src/assets/icon-partly-cloudy.webp";
    case 3:
      return "src/assets/icon-overcast.webp";
    case 45:
    case 48:
      return "src/assets/icon-fog.webp";
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return "src/assets/icon-drizzle.webp";
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
    case 80:
    case 81:
    case 82:
      return "src/assets/icon-rain.webp";
    case 71:
    case 73:
    case 75:
    case 77:
    case 85:
    case 86:
      return "src/assets/icon-snow.webp";
    case 95:
    case 96:
    case 99:
      return "src/assets/icon-storm.webp";
    default:
      return undefined;
  }
}

export function getWeekdayFromISO(
  isoString: string | undefined,
  length: "short" | "long"
): string {
  if (isoString === undefined) return "";
  const date =
    isoString.length === 10
      ? new Date(`${isoString}T00:00:00`)
      : new Date(isoString);
  return date.toLocaleDateString("en-US", { weekday: length });
}

export function getDateFromISO(isoString: string | undefined): string {
  if (isoString === undefined) return "";
  const date = new Date(isoString);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function getHourString(isoString: string | undefined): string {
  if (isoString === undefined) return "";
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    hour12: true,
  });
}
