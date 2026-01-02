import { axiosPrivate } from "@/helper/axiosPrivate";



const addUser = async (data) => {
  try {
    const result = await axiosPrivate.post('/user/add-user', data);
    console.log(result,"res")
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchUser = async () => {
  try {
    const result = await axiosPrivate.get('/admin/user-profile-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



const updateUser = async (data) => {
  try {
    const result = await axiosPrivate.post('/user/update-user-profile',{
      ...data
    });
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const activateUser = async (data) => {
  try {
    const result = await axiosPrivate.patch('/admin/activate-user',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const resetPassword = async (data) => {
  try {
    const result = await axiosPrivate.patch('/admin/reset-password',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const changeUserRole = async (data) => {
  try {
    const result = await axiosPrivate.patch('/admin/change-user-role',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addUser,fetchUser,updateUser,activateUser,resetPassword,changeUserRole
}