
import type { LoginRequest, LoginResponse } from "../types/auth";

export async function loginRequest(args: LoginRequest): Promise<LoginResponse> {
  try {
    const response = await fetch(import.meta.env['VITE_API_BASE_URL'] + "/api/v1/auth/login", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      // Essential for receiving and sending session cookies cross-origin
      credentials: 'include',
      body: JSON.stringify(args)
    });
    let data = await response.json();

    return data;
  } catch (errors: any) {
  }
}