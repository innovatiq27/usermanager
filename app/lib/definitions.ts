export interface Result<T> {
  success: boolean;
  resultCode: string;
  message: string;
  messageTitle: string;
  data: T | null;
  errors?: ErrorResult[] | null;
}

export interface ErrorResult {
  key: string;
  value: string[];
}
