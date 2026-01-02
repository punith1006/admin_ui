import { axiosPrivate } from "@/helper/axiosPrivate";



const addUserCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post('/user/add-user-inquiry', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchUserCourseSchedule = async () => {
  try {
    const result = await axiosPrivate.get('/admin/user-course-schedule-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateUserCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/update-user-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addUserCourseSchedule,fetchUserCourseSchedule,updateUserCourseSchedule
}