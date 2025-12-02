export interface PollOption {
  option: string;
  votes: number;
}

export interface Poll {
  id: string;
  name: string;
  options: PollOption[];
  createdAt: Date | string;
  ended: boolean;
}
