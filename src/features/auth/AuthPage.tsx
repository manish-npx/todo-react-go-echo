import { useAuthStore } from "@/store/authStore"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation } from "@tanstack/react-query"
import { useForm, type SubmitHandler } from "react-hook-form"
import { z } from "zod"
import { authApi } from "@/api"
import type { AuthResponse } from "@/types/user"

const loginSchema = z.object({
  email: z.email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

const registerSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.email("Enter a valid email"),
  mobile: z.string().min(8, "Mobile is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
})

type LoginFormValues = z.infer<typeof loginSchema>
type RegisterFormValues = z.infer<typeof registerSchema>

export const AuthPage = (): React.ReactElement => {
  const setToken = useAuthStore((state) => state.setToken)
  const token = useAuthStore((state) => state.token)

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", mobile: "", password: "" },
  })

  const loginMutation = useMutation({
    mutationFn: (data: LoginFormValues) => authApi.login(data),
    onSuccess: (response: AuthResponse) => {
      setToken(response.token)
      loginForm.reset()
    },
  })

  const registerMutation = useMutation({
    mutationFn: (data: RegisterFormValues) => authApi.register(data),
    onSuccess: () => {
      registerForm.reset()
    },
  })

  const onLoginSubmit: SubmitHandler<LoginFormValues> = (values) => {
    loginMutation.mutate(values)
  }

  const onRegisterSubmit: SubmitHandler<RegisterFormValues> = (values) => {
    registerMutation.mutate(values)
  }

  const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) return error.message
    return "An error occurred"
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Authentication</h2>
            <span className={`px-4 py-2 rounded-full font-semibold text-sm ${
              token
                ? "bg-emerald-100 text-emerald-800"
                : "bg-slate-100 text-slate-700"
            }`}>
              {token ? "Logged In" : "Logged Out"}
            </span>
          </div>

          {(loginMutation.error || registerMutation.error) && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm font-semibold">
                {getErrorMessage(loginMutation.error || registerMutation.error)}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Register Form */}
            <div className="bg-slate-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Register</h3>
              <form className="space-y-4" onSubmit={registerForm.handleSubmit(onRegisterSubmit)}>
                <div>
                  <input
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Name"
                    {...registerForm.register("name")}
                  />
                  {registerForm.formState.errors.name && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {registerForm.formState.errors.name.message}
                    </small>
                  )}
                </div>
                <div>
                  <input
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Email"
                    {...registerForm.register("email")}
                  />
                  {registerForm.formState.errors.email && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {registerForm.formState.errors.email.message}
                    </small>
                  )}
                </div>
                <div>
                  <input
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Mobile"
                    {...registerForm.register("mobile")}
                  />
                  {registerForm.formState.errors.mobile && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {registerForm.formState.errors.mobile.message}
                    </small>
                  )}
                </div>
                <div>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Password"
                    {...registerForm.register("password")}
                  />
                  {registerForm.formState.errors.password && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {registerForm.formState.errors.password.message}
                    </small>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={registerMutation.isPending}
                  className="w-full py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-semibold rounded-lg transition"
                >
                  {registerMutation.isPending ? "Registering..." : "Register"}
                </button>
              </form>
            </div>

            {/* Login Form */}
            <div className="bg-slate-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Login</h3>
              <form className="space-y-4" onSubmit={loginForm.handleSubmit(onLoginSubmit)}>
                <div>
                  <input
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Email"
                    {...loginForm.register("email")}
                  />
                  {loginForm.formState.errors.email && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {loginForm.formState.errors.email.message}
                    </small>
                  )}
                </div>
                <div>
                  <input
                    type="password"
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    placeholder="Password"
                    {...loginForm.register("password")}
                  />
                  {loginForm.formState.errors.password && (
                    <small className="text-red-600 text-xs mt-1 block">
                      {loginForm.formState.errors.password.message}
                    </small>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={loginMutation.isPending}
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-semibold rounded-lg transition"
                >
                  {loginMutation.isPending ? "Logging in..." : "Login"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AuthPage
