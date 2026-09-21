/** Standard API response shape */
export function ok<T>(data: T, message?: string) {
  return { success: true, data, message };
}

export function fail(message: string, errors?: string[]) {
  return { success: false, message, errors };
}
