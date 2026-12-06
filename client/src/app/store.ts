import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/authSlice";
import studentReducer from "@/features/student/studentSlice";
import recruiterReducer from "@/features/recruiter/recruiterSlice";
import adminReducer from "@/features/admin/adminSlice";
import notificationReducer from "@/features/notifications/notificationSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    student: studentReducer,
    recruiter: recruiterReducer,
    admin: adminReducer,
    notification: notificationReducer,
  },
});

/** The type of the complete Redux state tree. */
export type RootState = ReturnType<typeof store.getState>;

/** The type of dispatch, including all configured thunk middleware. */
export type AppDispatch = typeof store.dispatch;
