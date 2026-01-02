import { axiosPrivate } from "@/helper/axiosPrivate";



const addCustomCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-Custom-course', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCustomCourses = async () => {
  try {
    const result = await axiosPrivate.get('/admin/Custom-course-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCustomCoursesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/Custom-course-id',{params:{
      courseId:id
    }});
    return result.data.courses[0];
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



const updateCustomCourse = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-Custom-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCustomCourse = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-Custom-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseTraningMode, addCustomCourse,fetchCustomCourses,updateCustomCourse,deleteCustomCourse,fetchCustomCoursesById
}