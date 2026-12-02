'use client';

import { useForm } from "react-hook-form";

interface LoginRequestType {
    email: string;
    password: string;
}

export default function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
        }
    });

    // logic handle login
    const onHandleLoginForm = async (data: LoginRequestType) => {
        console.log(`Form Login: `, data);
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (response.ok) {
                const responseData = await response.json();
                console.log(`---> UserLoginData: `, responseData);
                return responseData;
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="mb-6 space-y-1.5">
                <h3 className="text-2xl font-semibold tracking-tight text-zinc-950">
                    Welcome back
                </h3>
                <p className="text-sm text-zinc-500">
                    Enter your email and password to login to your account
                </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit(onHandleLoginForm)}>
                {/* Email */}
                <div className="space-y-2">
                    <label
                        htmlFor="email"
                        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="haks@example.com"
                        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
                        {...register("email")}
                    />
                </div>

                {/* Password */}
                <div className="space-y-2">
                    <label
                        htmlFor="password"
                        className="text-sm font-medium leading-none text-zinc-950 peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        className="flex h-9 w-full rounded-md border border-zinc-200 bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:cursor-not-allowed disabled:opacity-50"
                        {...register("password")}
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="inline-flex h-9 w-full items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-zinc-50 shadow transition-colors hover:bg-zinc-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-zinc-950 disabled:pointer-events-none disabled:opacity-50"
                >
                    Login
                </button>
            </form>
        </div>
    );
}