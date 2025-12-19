export interface Conversation {
    _id: string;
    convTitle: string;
    participants_ids: string[];
    lastMessage?: string;
    convAvatar?: string;
}