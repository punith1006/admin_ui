import { axiosPrivate } from "@/helper/axiosPrivate";



const addOffer = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const addOfferPlan = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer-plan', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const addOfferType = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-offer-type', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchOffer = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-offer');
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
const fetchOfferType = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-offer-type');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};





const updateOffer = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const updatePlan = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const updateType = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-offer-type',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
   addOffer, addOfferPlan, addOfferType,fetchOffer,fetchOfferPlan,fetchOfferType,updateOffer,updateType,updatePlan
}