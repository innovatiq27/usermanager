"use server";

export interface SignupState {
  success?: boolean;
  message?: string;
  error?: string;
}

export async function signupAction(prevState: SignupState | null, formData: FormData): Promise<SignupState> {
  // Simulate network latency for a premium loading experience
  await new Promise((resolve) => setTimeout(resolve, 1000));

  const name = formData.get("name")?.toString()?.trim();
  const country = formData.get("country")?.toString()?.trim();
  const alphaTwoCode = formData.get("alpha_two_code")?.toString()?.trim()?.toUpperCase();
  const mobileNo = formData.get("mobileNo")?.toString()?.trim();
  const password = formData.get("password")?.toString();
  const confirmPassword = formData.get("confirmPassword")?.toString();
  const method = formData.get("method")?.toString() || "ef";

  // Validations
  if (!name) {
    return { success: false, error: "Please enter your name." };
  }

  if (!country) {
    return { success: false, error: "Please select or enter your country." };
  }

  if (!alphaTwoCode || alphaTwoCode.length !== 2) {
    return { success: false, error: "Country code must be exactly 2 characters (e.g., US, IN)." };
  }

  if (!mobileNo) {
    return { success: false, error: "Please enter your mobile number." };
  }

  if (!password) {
    return { success: false, error: "Please enter a password." };
  }

  if (password.length < 6) {
    return { success: false, error: "Password must be at least 6 characters." };
  }

  if (password !== confirmPassword) {
    return { success: false, error: "Passwords do not match." };
  }

  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "https://localhost:44354/";
  const baseUrl = apiBaseUrl.endsWith("/") ? apiBaseUrl : `${apiBaseUrl}/`;
  const url = `${baseUrl}api/Student/insert-${method}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        country,
        alpha_two_code: alphaTwoCode,
        mobileNo,
        Password: password, // Mapped to 'Password' property in C# StudentEntity [JsonPropertyName("Password")]
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const errorMessage = data?.Message || data?.Details || "Failed to register student on the server.";
      return {
        success: false,
        error: errorMessage,
      };
    }

    const insertedId = data?.Id || "N/A";
    const methodUsed = method === "ef" ? "Entity Framework Core" : "Stored Procedure";
    return {
      success: true,
      message: `Account successfully created using ${methodUsed}! Student ID: ${insertedId}`,
    };
  } catch (err: any) {
    console.error("Signup API connection error:", err);
    return {
      success: false,
      error: `Could not connect to the backend server (${url}). Please ensure the backend is running.`,
    };
  }
}

