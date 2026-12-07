import { useAppDispatch as useDispatch } from "@/app/hooks";
import { useNavigate } from "react-router-dom";

import Sidebar, { type SidebarMenuItem } from "./Sidebar";
import Navbar from "./Navbar";
import type { ReactNode } from "react";

import Loader from "@/components/ui/Loader";

import { resetStudentState } from "../../features/student/studentSlice";
import { resetRecruiterState } from "../../features/recruiter/recruiterSlice";
import { clearNotifications } from "../../features/notifications/notificationSlice";
import { toast } from "react-toastify";
import { useLogout } from "@/hooks/apis/useLogout";
import { getErrorMessage } from "@/error/formatError";

/** Props shared by the dashboard layout and its pages. */
type LayoutProps = {
  children: ReactNode;
  sidebarMenu: SidebarMenuItem[];
  title?: string;
  subtitle?: string;
  navbarTitle?: string;
  navbarSubtitle?: string;
  userName?: string;
  department?: string;
  profilePicture?: string;
};

const Layout = ({
  children,
  sidebarMenu,
  title = "PMS",
  subtitle = "Placement Management System",

  navbarTitle,
  navbarSubtitle,
  userName,
  department,
  profilePicture,
}: LayoutProps) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutateAsync: logout, isPending: loading } = useLogout();
  const handleLogout = async () => {
    try {
      const response = await logout();
      toast.success(response.message || "Logged out successfully");
      dispatch(resetStudentState());
      dispatch(resetRecruiterState());
      dispatch(clearNotifications());
      navigate("/login", { replace: true });
    } catch (error) {
      toast.error(
        getErrorMessage(error, "Logout failed. Please try again."),
      );
    }
  };

  if (loading) {
    return <Loader text="Logging out..." />;
  }

  return (
    <div className="h-screen flex overflow-hidden bg-slate-50">
      <Sidebar
        title={title}
        subtitle={subtitle}
        menuItems={sidebarMenu}
        onLogout={handleLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar
          title={navbarTitle}
          subtitle={navbarSubtitle}
          userName={userName}
          department={department}
          profilePicture={profilePicture}
        />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-[1600px] mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
