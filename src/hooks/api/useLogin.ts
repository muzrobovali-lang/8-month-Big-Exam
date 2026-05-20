import { useMutation } from "@tanstack/react-query";
import axios from "axios";

interface ILoginForm {
  email: string;
  password: string;
}

export const useLogin = () => {
  const { data, isPending, isSuccess, isError, mutateAsync } = useMutation({
    mutationKey: ["login"],
    mutationFn: (formData: ILoginForm) =>
      axios.post("http://localhost:3001/api/auth/login", {
        email: formData.email,
        password: formData.password,
      }),
  });

  return { data, isPending, isSuccess, isError, mutateAsync };
};
