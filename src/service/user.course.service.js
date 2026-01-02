import { axiosPrivate } from "@/helper/axiosPrivate";



const addUserCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/user/add-user-inquiry', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchUserCourse = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/user-training-statistics',{params:{
      userId:id
    }});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateUserCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/update-user-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addUserCourse,fetchUserCourse,updateUserCourse
}