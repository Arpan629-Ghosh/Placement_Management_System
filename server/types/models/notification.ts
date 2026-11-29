
import { Types } from "mongoose";

export type NotificationType =
  | "job"
  | "application"
  | "interview"
  | "system";


export interface NotificationMeta {
  jobId?: Types.ObjectId;
  applicationId?: Types.ObjectId;
  status?: string;
}

export interface Notification {
  recipient: Types.ObjectId;

  type: NotificationType;

  message: string;

  isRead?: boolean;

  meta?: NotificationMeta;
}
