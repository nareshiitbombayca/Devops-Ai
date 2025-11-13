export enum Sender {
  User = 'user',
  AI = 'ai',
  System = 'system',
}

export interface Message {
  id: string;
  sender: Sender;
  content: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}
