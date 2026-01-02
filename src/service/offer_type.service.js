import { axiosPrivate } from "@/helper/axiosPrivate";



const addOfferType = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer-type', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchOfferType = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-offer-type');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateOfferType = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer-type',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addOfferType,fetchOfferType,updateOfferType
}