import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AuthForm from "../components/AuthForm";
import { useResetPassword } from "@/hooks/apis/useResetPassword";
import { getErrorMessage } from "@/error/formatError";
interface ResetPasswordData {
  [key: string]: string;
  password: string;
  confirmPassword: string;
}

export interface ResetPasswordForm {
  email: string;
  otp: string;
  newPassword: string;
}

const ResetPassword = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;
  const otp = location.state?.otp;

  const [formData, setFormData] = useState<ResetPasswordData>({
    password: "",
    confirmPassword: "",
  });

  const { mutateAsync: resetPassword } = useResetPassword();

  // ðŸš€ SUBMIT
  const handleSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      const response = await resetPassword({
        email,
        otp,
        newPassword: formData.password,
      });
      toast.success(response.message || "Password reset successful");
      navigate("/login");
    } catch (error) {
      toast.error(getErrorMessage(error, "Failed to reset password"));
    }
  };

  const fields = [
    {
      name: "password",
      type: "password",
      label: "New Password",
      placeholder: "Enter new password",
    },
    {
      name: "confirmPassword",
      type: "password",
      label: "Confirm Password",
      placeholder: "Re-enter new password",
    },
  ];

  return (
    <AuthForm
      title="Create New Password"
      subtitle={
        <div className="text-center">
          <p className="text-gray-300 text-sm">Almost there!</p>
          <p className="text-gray-400 text-xs mt-1">
            Enter a strong password to secure your account.
          </p>
        </div>
      }
      fields={fields}
      formData={formData}
      setFormData={setFormData}
      onSubmit={handleSubmit}
      buttonText="Reset Password"
      footer={
        <p className="text-gray-400 text-sm">
          Back to{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      }
    />
  );
};

export default ResetPassword;
