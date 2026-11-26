import { loginFieldes } from "@/lib/schemes/auth.schema";
import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import toast from "react-hot-toast";

export default function useLogin() {
  // mutation
  const { isPending, error, mutate } = useMutation({
    // login fun
    mutationFn: async (loginFields: loginFieldes) => {
      const toastId = toast.loading("Loading");

      try {
        const response = await signIn("credentials", {
          redirect: false,
          callbackUrl: "/",
          email: loginFields.email,
          password: loginFields.password,
        });

        if (!response?.ok) {
          throw new Error(response?.error || "Login failed");
        }

        return response;
      } finally {
        toast.dismiss(toastId);
      }
    },

    onSuccess(data) {
      toast.success("login successfully");
      setTimeout(() => {
        window.location.href = "/";
      }, 1000);
      console.log(data?.url);
    },

    onError(error) {
      toast.error(error.message);
    },
  });

  return { error, isPending, login: mutate };
}
