import { axiosPrivate } from "@/helper/axiosPrivate";



const addFeatureCustomer = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-feature-customer', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchFeatureCustomer = async () => {
  try {
    const result = await axiosPrivate.get('/admin/feature-customer-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};







const updateFeatureCustomer = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-feature-customer',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
    addFeatureCustomer,fetchFeatureCustomer,updateFeatureCustomer
}