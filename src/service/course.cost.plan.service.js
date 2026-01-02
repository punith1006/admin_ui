import { axiosPrivate } from "@/helper/axiosPrivate";



const addCourseCostPlan = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-course-cost-plan', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCourseCostPlans = async () => {
  try {
    const result = await axiosPrivate.get('/admin/course-cost-plan-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCourseCostPlansById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/course-cost-plan-list',{params:{
      courseCostPlanId:id
    }});
    return result.data.courseCostPlans[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCourseCostPlansCourseById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/course-cost-plan-list',{params:{
      courseId:id
    }});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const updateCourseCostPlan = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course-cost-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const updateCourseCostPlanBulk = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-course-cost-plan-bulk',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCourseCostPlan = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-course-cost-plan',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseCostPlansCourseById, addCourseCostPlan,fetchCourseCostPlans,updateCourseCostPlan,updateCourseCostPlanBulk,deleteCourseCostPlan,fetchCourseCostPlansById
}