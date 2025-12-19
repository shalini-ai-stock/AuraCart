
export enum MessageRole {
  USER = 'user',
  ASSISTANT = 'assistant',
  SYSTEM = 'system'
}

export interface Product {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  url: string;
  source: string;
}

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  products?: Product[];
  visualizations?: string[]; // Base64 or URLs
  groundingSources?: { title: string; uri: string }[];
  timestamp: number;
}

export interface AppState {
  messages: ChatMessage[];
  cart: Product[];
  isSearching: boolean;
  isVisualizing: boolean;
}
