import { axiosPrivate } from "@/helper/axiosPrivate";



const addCertificateCourseCostPlan = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-certificate-course-cost-plan', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCertificateCourseCostPlans = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-cost-plan',{params:{
      certificateCourseId:id
    }});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCertificateCourseCostPlansById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-cost-plan',{params:{
      certificateCourseCostPlanId:id
    }});
    return result.data.certificateCourseCostPlans[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



const updateCertificateCourseCostPlan = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-certificate-course-cost-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const updateCertificateCourseCostPlanBulk = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-certificate-course-cost-plan-bulk',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const deleteCertificateCourseCostPlan = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-certificate-course-cost-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
addCertificateCourseCostPlan,fetchCertificateCourseCostPlans,updateCertificateCourseCostPlan,updateCertificateCourseCostPlanBulk,deleteCertificateCourseCostPlan,fetchCertificateCourseCostPlansById
}