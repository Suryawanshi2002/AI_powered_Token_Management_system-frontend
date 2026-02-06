export interface Token {
  id: number;
  tokenNumber: string;
  userId: number;
  serviceId: number;
  status: string;
  bookingTime: Date;
  scheduledTime: Date;
  completionTime: Date;
  counterNumber: number;
  estimatedWaitTime: number;
}
