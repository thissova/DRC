import { axiosRequest } from ".";

export const statistics = async () => {
  console.log("entered statistics");
  return await axiosRequest({
    url: "/statistics/latest",
  });
};
