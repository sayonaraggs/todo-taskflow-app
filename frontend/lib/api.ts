const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  created_at: string;
}

export interface CreateTodoRequest {
  title: string;
  completed?: boolean;
}

export interface ApiError {
  error: string;
}

class ApiRequestError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = "ApiRequestError";
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    let message = "An error occurred";
    try {
      const data: ApiError = await response.json();
      message = data.error ?? message;
    } catch {
      // ignore parse error
    }
    throw new ApiRequestError(message, response.status);
  }
  return response.json() as Promise<T>;
}

export async function getTodos(): Promise<Todo[]> {
  const response = await fetch(`${BASE_URL}/`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return handleResponse<Todo[]>(response);
}

export async function createTodo(data: CreateTodoRequest): Promise<Todo> {
  const response = await fetch(`${BASE_URL}/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  return handleResponse<Todo>(response);
}