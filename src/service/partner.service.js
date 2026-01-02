import { axiosPrivate } from "@/helper/axiosPrivate";



const addPartner = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-partner', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchPartners = async () => {
  try {
    const result = await axiosPrivate.get('/admin/partner-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchPartnerById = async (id) => {
  try {
    const result = await axiosPrivate.get('/lms/partner',{params:{
      partnerId:id
    }});
    return result?.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchPartnerCategory = async () => {
  try {
    const result = await axiosPrivate.get('/lms/partner-course-category');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



const updatePartner = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-partner',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deletePartner = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchPartnerCategory,  addPartner,fetchPartners,updatePartner,deletePartner,fetchPartnerById
}