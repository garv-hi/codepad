export interface ChatMessage {
  role: "user" | "model";
  content: string;
}

export interface RunCodeParams {
  code: string;
  compiler: string;
  input?: string;
}

export interface RunCodeResponse {
  output?: string;
  error?: string;
  status: boolean;
  exit_code: number;
  signal: string | number | null;
  time: number;
  total: number;
  memory: number;
}
