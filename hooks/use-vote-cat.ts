import { axiosInstance } from "@/services";
import { useMutation } from "@tanstack/react-query";

export const voteCat = async (image_id: string, value: 1 | 0) => {
  const response = await axiosInstance.post("/votes", {
    image_id,
    value,
  });
  return response.data;
};

export function useVoteCat() {
  return useMutation({
    mutationFn: ({ image_id, value }: { image_id: string; value: 1 | 0 }) =>
      voteCat(image_id, value),
    onSuccess: () => {
      console.log("Vote submitted successfully!");
    },
    onError: (error) => {
      console.error("Error submitting vote:", error);
    },
  });
}
