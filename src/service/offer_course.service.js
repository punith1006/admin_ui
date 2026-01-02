import { axiosPrivate } from "@/helper/axiosPrivate";



const addOfferCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchOfferCourse = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-offer');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateOfferCourse = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addOfferCourse,fetchOfferCourse,updateOfferCourse
}