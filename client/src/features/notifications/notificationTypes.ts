/** API notification shape consumed by the notification list and navigation. */
export type Notification = {
  _id: string;
  type: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  meta?: {
    applicationId?: string;
    jobId?: string;
  };
};
