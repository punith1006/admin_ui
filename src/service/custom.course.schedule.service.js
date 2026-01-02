import { axiosPrivate } from "@/helper/axiosPrivate";



const addCustomCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-custom-course-schedule', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCustomCourseSchedules = async () => {
  try {
    const result = await axiosPrivate.get('/admin/custom-course-schedule');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCustomCourseSchedulesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/custom-course-schedule',{params:{
      customScheduleId:id
    }});
    return result.data.customCourseSchedules[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCourseTraningMode = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-training-mode');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



const updateCustomCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-custom-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCustomCourseSchedule = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-custom-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseTraningMode, addCustomCourseSchedule,fetchCustomCourseSchedules,updateCustomCourseSchedule,deleteCustomCourseSchedule,fetchCustomCourseSchedulesById
}