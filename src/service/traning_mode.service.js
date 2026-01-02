import { axiosPrivate } from "@/helper/axiosPrivate";



const addTrainingMode = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-training-mode', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchTrainingMode = async () => {
  try {
    const result = await axiosPrivate.get('/admin/training-mode');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateTrainingMode = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-training-mode',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addTrainingMode,fetchTrainingMode,updateTrainingMode
}