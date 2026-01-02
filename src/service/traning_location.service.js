import { axiosPrivate } from "@/helper/axiosPrivate";



const addTrainingLocation = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-training-location', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchTrainingLocation = async () => {
  try {
    const result = await axiosPrivate.get('/admin/training-location');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateTrainingLocation = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-training-location',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addTrainingLocation,fetchTrainingLocation,updateTrainingLocation
}