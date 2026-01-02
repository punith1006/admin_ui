import { axiosPrivate } from "@/helper/axiosPrivate";



const addCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-course', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCourses = async (params) => {
  try {
    const result = await axiosPrivate.get('/admin/course-list',{params:params});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCoursesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/course-list',{params:{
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



const updateCourse = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCourse = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseTraningMode, addCourse,fetchCourses,updateCourse,deleteCourse,fetchCoursesById
}