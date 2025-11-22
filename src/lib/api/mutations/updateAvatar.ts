import { axiosInstance } from "../axiosInstance";

export const updateAvatar = async (userId?: string, mediaId?: string) => {
  if (!userId || !mediaId) throw new Error();

  const response = await axiosInstance.patch(`/api/users/${userId}`, {
    avatar: mediaId,
  });

  return response.data;
};
