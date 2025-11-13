export enum MessageType {
  TEXT = 'TEXT',
  IMAGE = 'IMAGE',
  AUDIO = 'AUDIO',
}

export interface User {
  id: string; // This will be the Firebase Auth UID
  name: string;
  email: string; // Added for search and profile display
  avatarUrl: string;
  status: 'online' | 'away' | 'offline';
  statusMessage?: string;
  publicKey?: string;
  lastSeen?: any; // Firestore Timestamp
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: any; // Can be FieldValue.serverTimestamp() or a Firestore Timestamp
  type: MessageType;
  isRead: boolean;
}

export interface Chat {
  id: string;
  participantIds: string[];
  participants: { [key: string]: User }; // Map of userId to User object for quick lookup
  lastMessage?: Message;
  typing?: { [key: string]: boolean };
  isReadyForEncryption?: boolean;
}
