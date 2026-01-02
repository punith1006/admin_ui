import { axiosPrivate } from "@/helper/axiosPrivate";



const addInstructor = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-course-instructor', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchInstructor = async () => {
  try {
    const result = await axiosPrivate.get('/admin/course-instructor');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateInstructor = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course-instructor',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addInstructor,fetchInstructor,updateInstructor
}