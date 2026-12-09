import React, { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { clearAuth, setAuthenticated } from "./authSlice";
import { tokenManager } from "./tokenManager";
import { refreshSession } from "@/apis/axiosInstance";
import { getProfile } from "@/features/student/studentThunks";
import { getRecruiterProfile } from "@/features/recruiter/recruiterThunks";
import Loader from "@/components/ui/Loader";

type Props = {
  children: React.ReactNode;
};

const AuthInitializer = ({ children }: Props) => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { status, user } = useAppSelector((state) => state.auth);
  const { profileFetched: studentProfileFetched, profileLoading: studentProfileLoading } =
    useAppSelector((state) => state.student);
  const {
    profileFetched: recruiterProfileFetched,
    profileLoading: recruiterProfileLoading,
  } = useAppSelector((state) => state.recruiter);

  const checkingStudentProfile =
    status === "authenticated" &&
    user?.role === "student" &&
    !studentProfileFetched;
  const checkingRecruiterProfile =
    status === "authenticated" &&
    user?.role === "recruiter" &&
    !recruiterProfileFetched;

  useEffect(() => {
    let cancelled = false;

    const handleSessionExpired = () => {
      tokenManager.clearAccessToken();
      dispatch(clearAuth());
      queryClient.clear();
    };

    window.addEventListener("auth:session-expired", handleSessionExpired);

    const restoreSession = async () => {
      try {
        const payload = await refreshSession();

        if (cancelled) return;

        dispatch(setAuthenticated(payload.user));
      } catch {
        if (cancelled) return;

        tokenManager.clearAccessToken();
        dispatch(clearAuth());
        queryClient.clear();
      }
    };

    restoreSession();

    return () => {
      cancelled = true;

      window.removeEventListener("auth:session-expired", handleSessionExpired);
    };
  }, [dispatch, queryClient]);

  useEffect(() => {
    if (status !== "authenticated") return;

    if (
      user?.role === "student" &&
      !studentProfileFetched &&
      !studentProfileLoading
    ) {
      dispatch(getProfile());
    } else if (
      user?.role === "recruiter" &&
      !recruiterProfileFetched &&
      !recruiterProfileLoading
    ) {
      dispatch(getRecruiterProfile());
    }
  }, [
    dispatch,
    recruiterProfileFetched,
    recruiterProfileLoading,
    status,
    studentProfileFetched,
    studentProfileLoading,
    user?.role,
  ]);

  if (status === "checking") {
    return <Loader fullScreen size="lg" text="Checking your session..." />;
  }

  if (checkingStudentProfile || checkingRecruiterProfile) {
    return <Loader fullScreen size="lg" text="Checking your profile..." />;
  }

  return children;
};

export default AuthInitializer;
