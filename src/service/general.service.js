import { axiosPrivate } from "@/helper/axiosPrivate";



const addGeneral = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-general-item', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchGeneral = async () => {
  try {
    const result = await axiosPrivate.get('/admin/general-item-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};







const updateGeneral = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-general-item',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
    addGeneral,fetchGeneral,updateGeneral
}