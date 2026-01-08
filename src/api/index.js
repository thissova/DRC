import axios from "axios";

axios.defaults.baseURL = "https://russianwarship.rip/api/v2";

export const axiosRequest = async ({
  method = "get",
  url,
  params = {},
  responseType = "json",
  data = undefined,
  headers = {
    "Content-Type": "application/json",
  },
}) => {
  try {
    const response = await axios({
      method,
      url,
      baseURL: axios.defaults.baseURL,
      // ...
    });
    console.log("api log:", response.data.data);
    return response.data.data;
  } catch (e) {
    console.error("API Error details:", e.message);
  }
};
