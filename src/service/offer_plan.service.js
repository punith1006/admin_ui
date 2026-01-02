import { axiosPrivate } from "@/helper/axiosPrivate";



const addOfferPlan = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer-plan', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchOfferPlan = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-offer-plan');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateOfferPlan = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
  addOfferPlan,fetchOfferPlan,updateOfferPlan
}