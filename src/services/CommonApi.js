import allApi from "./Allapis";
import { baseUrl } from "./BaseUrl";

export const getdata = async () => {
  return await allApi("get", `${baseUrl}/studentDetails`, "");
};
export const postData = async (data) => {
  return allApi("post", `${baseUrl}/studentDetails`, data);
};
export const deleteData = async (id) => {
  return await allApi("delete", `${baseUrl}/studentDetails/${id}`,{});
};
export const editData=async(id,reqbody)=>{
    return await allApi("patch",`${baseUrl}/studentDetails/${id}`,reqbody);
}
