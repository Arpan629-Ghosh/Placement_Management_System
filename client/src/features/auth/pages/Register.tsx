import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";
import { toast } from "react-toastify";
import { useSignup } from "@/hooks/apis/useSignup";
import { getErrorMessage } from "@/error/formatError";

export interface SignUpForm {
  [key: string]: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SignUpForm>({
    name: "",
    email: "",
    password: "",
    role: "",
  });
  const { mutateAsync: signup, isPending: loading } = useSignup();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const response = await signup(formData);
      toast.success(response.message || "User registration successfully!");
      localStorage.setItem(
        "tempUser",
        JSON.stringify({
          name: formData.name,
          email: formData.email,
        }),
      );
      navigate("/verify-email", {
        state: { email: formData.email },
      });
    } catch (error) {
      toast.error(
        getErrorMessage(error, "Registration failed. Please try again."),
      );
    }
  };

  const fields = [
    { name: "name", type: "text", placeholder: "Full Name" },
    { name: "email", type: "email", placeholder: "Email ID" },
    { name: "password", type: "password", placeholder: "Password" },
    {
      name: "role",
      type: "text",
      placeholder: "Student / Recruiter / Admin",
    },
  ];

  return (
    <AuthForm
      title="Create Account"
      fields={fields}
      formData={formData}
      setFormData={(value) =>
        setFormData((prev) => ({
          ...prev,
          ...(typeof value === "function" ? value(prev) : value),
        }))
      }
      onSubmit={handleSignup}
      buttonText={`${loading ? "Registering..." : "Sign Up"}`}
      footer={
        <p className="text-gray-300">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer"
          >
            Login
          </span>
        </p>
      }
    />
  );
};

export default Register;
