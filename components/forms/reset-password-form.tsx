
'use client'

import { cn } from "@/lib/utils"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { useRouter, useSearchParams } from "next/navigation";


import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import React from "react"
import { Loader2 } from "lucide-react"
import { authClient } from "@/lib/auth-client"

// 1. Define validation schema
const formSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters."),

  confirmPassword: z
    .string()
    .min(8, "Password must be at least 8 characters."),

})

type LoginFormValues = z.infer<typeof formSchema>

export function ResetPasswordForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  
  const [isLoading, setIsLoading] = React.useState(false)
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  })

  // 3. Handle submission
  async function onSubmit(data: LoginFormValues) {
    try {
        setIsLoading(true);
        
        if (data.password !== data.confirmPassword) {
            toast.error("Passwords do not match.");
            setIsLoading(false);
            return;
        }
      const {error} = await authClient.resetPassword({ newPassword: data.password, token: token ?? "", });
      if (!error) {
        toast.success("Password reset successfully.");
        router.push("/login"); // Redirect to login on successful login
      } else {
        toast.error(error.message);
      }
    } catch (error) {
      console.error("Error during login:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Reset you password</CardTitle>
          <CardDescription>
            Enter your new password below to reset your password.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>

              {/* Password Field */}
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center">
                      <FieldLabel htmlFor={field.name}>
                        Password
                      </FieldLabel>
                    </div>

                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      placeholder="*********"
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* confirmPassword Field */}
              <Controller
                name="confirmPassword"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="flex items-center">
                      <FieldLabel htmlFor={field.name}>
                        Confirm Password
                      </FieldLabel>
                    </div>

                    <Input
                      {...field}
                      id={field.name}
                      type="password"
                      placeholder="*********"
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              {/* Buttons */}
              <Field>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Reset Password"}
                </Button>

                <FieldDescription className="text-center">
                  Don't have an account? <a href="/signup">Sign up</a>
                </FieldDescription>
              </Field>

            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
