import { axiosPrivate } from "@/helper/axiosPrivate";



const addCategory = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-course-category', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCategory = async () => {
  try {
    const result = await axiosPrivate.get('/admin/course-category-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateCategory = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course-category',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addCategory,fetchCategory,updateCategory
}