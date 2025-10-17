import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { LoginForm } from "@/components/ui/forms/login-form";
import { RegisterForm } from "@/components/ui/forms/register-form";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <Tabs defaultValue="login" className="w-[350px] sm:w-[400px]">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger className="grid-col-1" value="login">
              Login
            </TabsTrigger>
            <TabsTrigger className="grid-col-1" value="register">
              Register
            </TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <LoginForm />
          </TabsContent>
          <TabsContent value="register">
            <RegisterForm />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
