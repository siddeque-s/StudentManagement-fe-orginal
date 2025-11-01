import axios from "axios";

const allApi = async (method, url, reqBody) => {
  let config = {
    method: method,
    url: url,
    data: reqBody,
  };
  return await axios(config)
    .then((rec) => {
      return rec;
    })
    .catch((error) => {
      return error;
    });
};

export default allApi;
