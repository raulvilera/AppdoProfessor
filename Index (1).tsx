import { useState, useCallback } from "react";
import LoginPage from "./LoginPage";

interface User {
  email: string;
  firstName: string;
  initials: string;
}

const Index = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = useCallback((userData: User) => {
    setUser(userData);
  }, []);

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center animate-fade-up">
        <h1 className="text-2xl font-black text-foreground mb-2">
          Bem-vindo, Prof. {user.firstName}! 👋
        </h1>
        <p className="text-sm text-muted-foreground font-mono">{user.email}</p>
      </div>
    </div>
  );
};

export default Index;
