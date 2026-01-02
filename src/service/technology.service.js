import { axiosPrivate } from "@/helper/axiosPrivate";



const addTechnology = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-technology', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchTechnology = async () => {
  try {
    const result = await axiosPrivate.get('/admin/technology-list');
    return result.data?.technologies??[];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateTechnology = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-technology',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addTechnology,fetchTechnology,updateTechnology
}