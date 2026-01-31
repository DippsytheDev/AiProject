/**
 * API Service
 * 
 * Centralized API client for making HTTP requests to the backend.
 */

const AUTH_API_BASE_URL = "http://173.212.214.208:8006";
const API_BASE_URL = "http://173.212.214.208:8001";

// Token storage key
const TOKEN_STORAGE_KEY = "grifosai_access_token";
const USER_STORAGE_KEY = "grifosai_user_data";

export interface GenerateTopicRequest {
  category: string;
  theme: string;
  difficulty: string;
  exclude_topics?: string[];
  custom_prompt?: string;
  generate_image?: boolean;
}

export interface GenerateTopicResponse {
  topic_id: string;
  topic: string;
  hint: string;
  images?: string[]; // Array of image URLs
}

// Authentication interfaces
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  user_id: string;
  email: string;
  username: string;
  tier: string;
  access_token: string;
  token_type: string;
}

export interface User {
  user_id: string;
  email: string;
  username: string;
  tier: string;
}

/**
 * Token Management
 */
export function getAccessToken(): string | null {
  return localStorage.getItem(TOKEN_STORAGE_KEY);
}

export function setAccessToken(token: string): void {
  localStorage.setItem(TOKEN_STORAGE_KEY, token);
}

export function clearAccessToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  localStorage.removeItem(USER_STORAGE_KEY);
}

export function getUserData(): User | null {
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function setUserData(user: User): void {
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
}

/**
 * Login user and store token
 * 
 * @param credentials - Email and password
 * @returns Promise resolving to the login response
 * @throws Error if login fails
 */
export async function login(
  credentials: LoginRequest
): Promise<LoginResponse> {
  const url = `${AUTH_API_BASE_URL}/api/v1/login`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: credentials.email,
        password: credentials.password,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Login failed: ${response.status} ${response.statusText}. ${errorText}`
      );
    }

    const data: LoginResponse = await response.json();
    
    // Store token and user data
    setAccessToken(data.access_token);
    setUserData({
      user_id: data.user_id,
      email: data.email,
      username: data.username,
      tier: data.tier,
    });

    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred during login");
  }
}

/**
 * Logout user and clear token
 */
export function logout(): void {
  clearAccessToken();
}

/**
 * Generate a puzzle topic using the API
 * 
 * @param request - The request parameters for topic generation
 * @returns Promise resolving to the generated topic response
 * @throws Error if the API request fails
 */
export async function generateTopic(
  request: GenerateTopicRequest
): Promise<GenerateTopicResponse> {
  const url = `${API_BASE_URL}/api/v1/generate`;
  const token = getAccessToken();

  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  // Add bearer token if available
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        category: request.category,
        theme: request.theme,
        difficulty: request.difficulty,
        exclude_topics: request.exclude_topics || [],
        custom_prompt: request.custom_prompt || "",
        generate_image: request.generate_image ?? true,
      }),
    });

    if (!response.ok) {
      // Handle 401 Unauthorized - token might be expired
      if (response.status === 401) {
        clearAccessToken();
        throw new Error("Session expired. Please login again.");
      }
      
      const errorText = await response.text();
      throw new Error(
        `API request failed: ${response.status} ${response.statusText}. ${errorText}`
      );
    }

    const data: GenerateTopicResponse = await response.json();
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("An unexpected error occurred while generating the topic");
  }
}
