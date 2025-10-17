"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import { LoadingSwap } from "@/components/ui/loading-swap";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";

import { authClient } from "@/lib/auth-client";
import { registerSchema } from "@/zod/auth";
import { toast } from "sonner";

type RegisterForm = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const {
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  async function handleRegister(data: RegisterForm) {
    await authClient.signUp.email(
      {
        ...data,
        callbackURL: "/base",
      },
      {
        onSuccess: () => {
          toast.success("Account created successfully!");
        },
        onError: (ctx) => {
          toast.error(`Failed to create account. ${ctx.error.message}`);
        },
      },
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Create your account</CardTitle>
          <CardDescription>
            Enter your email below to create your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleRegister)}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input {...register("name")} placeholder="John Doe" />
                <FieldDescription className="text-red-900">
                  {errors.name?.message}
                </FieldDescription>
              </Field>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input {...register("email")} placeholder="m@example.com" />
                <FieldDescription className="text-red-900">
                  {errors.email?.message}
                </FieldDescription>
              </Field>
              <Field>
                <Field className="grid grid-cols-2 gap-4">
                  <Field>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <PasswordInput {...register("password")} />
                    <FieldDescription className="text-red-900">
                      {errors.password?.message}
                    </FieldDescription>
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="confirm-password">
                      Confirm Password
                    </FieldLabel>
                    <PasswordInput {...register("confirmPassword")} />
                    <FieldDescription className="text-red-900">
                      {errors.confirmPassword?.message}
                    </FieldDescription>
                  </Field>
                </Field>
                {Object.keys(errors).length === 0 && (
                  <FieldDescription>
                    Must be at least 8 characters long.
                  </FieldDescription>
                )}
              </Field>
              <Field>
                <Button type="submit">
                  <LoadingSwap isLoading={isSubmitting} text="Create Account" />
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
