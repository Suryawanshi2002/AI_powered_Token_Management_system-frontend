export interface Queue {
  id: number;
  serviceId: number;
  tokenId: number;
  queuePosition: number;
  joinedAt: Date;
  servedAt: Date;
}
