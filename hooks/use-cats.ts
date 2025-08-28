import { axiosInstance } from "@/services";
import { useQuery } from "@tanstack/react-query";

export type Cat = {
  id: string;
  url: string;
  width: number;
  height: number;
};
export const getCats = async () => {
  const response = await axiosInstance.get<Cat[]>("/images/search?limit=10");
  return response.data;
};

export function useCats() {
  return useQuery({
    queryKey: ["cats"],
    queryFn: getCats,
  });
}
