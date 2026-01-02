import { axiosPrivate } from "@/helper/axiosPrivate";



const addUserInquiry = async (data) => {
  try {
    const result = await axiosPrivate.post('/user/add-user-inquiry', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchUserInquiry = async () => {
  try {
    const result = await axiosPrivate.get('/admin/user-inquiry-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateUserInquiry = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/update-user-inquiry',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addUserInquiry,fetchUserInquiry,updateUserInquiry
}