"use server";

export interface LoginState {
  success?: boolean;
  message?: string;
  error?: string;
}

export async function loginAction(prevState: LoginState | null, formData: FormData): Promise<LoginState> {
  // Simulate network latency for a premium loading experience
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const username = formData.get("username")?.toString()?.trim();
  const password = formData.get("password")?.toString();

  if (!username) {
    return { success: false, error: "Please enter your username or email." };
  }

  if (!password) {
    return { success: false, error: "Please enter your password." };
  }

  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters." };
  }

  // Example credentials checking
  if (username.toLowerCase() === "admin" && password === "password123") {
    return { success: true, message: "Welcome back, Administrator!" };
  }

  // Return success message for any standard demo logins
  return { success: true, message: `Successfully logged in as ${username}!` };
}
