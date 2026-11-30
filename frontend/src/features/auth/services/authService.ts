
import type { LoginRequest } from "../types/auth";

export function loginRequest(args: LoginRequest, setError: (err: string[]) => void) {
  try {
    const response = fetch(import.meta.env['VITE_API_BASE_URL'] + "/api/v1/auth/login", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // Essential for receiving and sending session cookies cross-origin
      credentials: 'include',
      body: JSON.stringify({
        args
      })
    });
    let data = response.then((res) => res.json())

    return data;
  } catch (errors: any) {
    setError(errors);
  }
}