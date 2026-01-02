import { axiosPrivate } from "@/helper/axiosPrivate";





const fetchRequestForm = async () => {
  try {
    const result = await axiosPrivate.get('/admin/request-form');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};







const updateRequestForm = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-request-form',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  fetchRequestForm,updateRequestForm
}