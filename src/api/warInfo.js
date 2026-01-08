import { axiosRequest } from ".";

export const warInfo = async () => {
  return await axiosRequest({
    url: "/war-info",
  });
};
