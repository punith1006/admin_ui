import { axiosPrivate } from "@/helper/axiosPrivate";



const addTrainingLanguage = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-training-language', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchTrainingLanguage = async () => {
  try {
    const result = await axiosPrivate.get('/admin/training-language');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateTrainingLanguage = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-training-language',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addTrainingLanguage,fetchTrainingLanguage,updateTrainingLanguage
}