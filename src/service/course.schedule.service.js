import { axiosPrivate } from "@/helper/axiosPrivate";



const addCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-course-schedule', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCourseSchedules = async () => {
  try {
    const result = await axiosPrivate.get('/admin/course-schedule-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCourseSchedulesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/course-schedule-list',{params:{
      courseId:id
    }});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCourseSchedulesBySheduleId = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/course-schedule-list',{params:{
      scheduleId:id
    }});
    return result.data?.courseSchedules[0];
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



const updateCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCourseSchedule = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseSchedulesBySheduleId,  fetchCourseTraningMode, addCourseSchedule,fetchCourseSchedules,updateCourseSchedule,deleteCourseSchedule,fetchCourseSchedulesById
}