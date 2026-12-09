import AppRoutes from "./routes/AppRoutes";
import type { ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./config/queryClient";
import { useGetCurrentUser } from "@/hooks/apis/useGetCurrentUser";
import AuthInitializer from "./features/auth/AuthInitializer";

const AuthSessionBootstrap = ({ children }: { children: ReactNode }) => {
  useGetCurrentUser();

  return children;
};

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthSessionBootstrap>
        <AuthInitializer>
          <AppRoutes />
        </AuthInitializer>
      </AuthSessionBootstrap>
    </QueryClientProvider>
  );
}

export default App;
