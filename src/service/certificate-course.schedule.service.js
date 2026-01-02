import { axiosPrivate } from "@/helper/axiosPrivate";



const addCertificateCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-certificate-course-schedule', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCertificateCourseSchedules = async () => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-schedule');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCertificateCourseSchedulesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-schedule',{params:{
      certificateCourseScheduleId:id
    }});
    return result.data.certificateCourseSchedules[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCourseTraningMode = async () => {
  try {
    const result = await axiosPrivate.get('/lms/course-training-mode');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



const updateCertificateCourseSchedule = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-certificate-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCertificateCourseSchedule = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-certificate-course-schedule',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchCourseTraningMode, addCertificateCourseSchedule,fetchCertificateCourseSchedules,updateCertificateCourseSchedule,deleteCertificateCourseSchedule,fetchCertificateCourseSchedulesById
}