export function getTempMetric(temp: number): string {
  return `${temp}°`;
}

export function getTempImperial(temp: number): string {
  return `${Math.round((temp * 9) / 5 + 32)}°`;
}

export function getWindMetric(wind: number): string {
  return `${wind} km/h`;
}

export function getWindImperial(wind: number): string {
  return `${Math.round(wind / 1.609)} mph`;
}

export function getPrecipitationMetric(precipitation: number): string {
  return `${precipitation} mm`;
}

export function getPrecipitationImperial(precipitation: number): string {
  return `${Math.round(precipitation / 25.4)} in`;
}
