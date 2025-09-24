"use client";

import { useState, useTransition } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { CardWrapper } from "@/components/auth/card-wrapper";
import { FormError } from "@/components/form-error";
import { FormSuccess } from "@/components/form-success";
import { registerSchema } from "@/schemas";
import { register } from "@/actions/register";

export const RegisterForm = () => {
  const [type, setType] = useState<string>("password");
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");

  const [isPending, startTransition] = useTransition();

  const form = useForm<z.infer<typeof registerSchema>>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      userName: "",
      email: "",
      password: "",
    },
  });

  const togglePasswordVisibility = () => {
    setType("text");

    setTimeout(() => {
      setType("password");
    }, 3000);
  };

  const isPasswordVisible = type === "text";

  function onSubmit(data: z.infer<typeof registerSchema>) {
    setError("");
    setSuccess("");

    startTransition(() => {
      register(data).then((res) => {
        setError(res.error);
        setSuccess(res.success);
      });
    });
  }

  return (
    <CardWrapper
      headerLabel="Create User"
      backButtonHref="/auth/login"
      backButtonLabel="Have an account?"
      showSocial
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-6"
        >
          <FormField
            control={form.control}
            name="userName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    placeholder="Name..."
                    {...field}
                    autoComplete="off"
                    autoCapitalize="off"
                    disabled={isPending}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    placeholder="Email..."
                    {...field}
                    autoComplete="off"
                    autoCapitalize="off"
                    disabled={isPending}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={type}
                      placeholder="Password..."
                      {...field}
                      autoComplete="off"
                      autoCapitalize="off"
                      disabled={isPending}
                    />
                    <button
                      type="button"
                      className="absolute right-2 top-1 p-1 text-gray-400 hover:text-gray-500"
                      onClick={() => togglePasswordVisibility()}
                      disabled={isPending}
                    >
                      {isPasswordVisible ? <EyeOff /> : <Eye />}
                    </button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormError message={error} />
          <FormSuccess message={success} />

          <Button
            type="submit"
            className="w-full cursor-pointer"
            disabled={isPending || !form.formState.isValid}
          >
            Register
          </Button>
        </form>
      </Form>
    </CardWrapper>
  );
};
