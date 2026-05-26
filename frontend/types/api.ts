export interface Todo {
  id: number;
  title: string;
  completed: 0 | 1;
  created_at: string;
}

export interface ApiSuccessResponse<T> {
  data: T;
  status: number;
}

export interface ApiErrorResponse {
  error: string;
  status: number;
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export type TodoList = Todo[];

export interface CreateTodoRequest {
  title: string;
}

export interface UpdateTodoRequest {
  title?: string;
  completed?: 0 | 1;
}