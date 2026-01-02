import { axiosPrivate } from "@/helper/axiosPrivate";



const addCertificateCourse = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-certificate-course', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchCertificateCourses = async () => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCertificateCoursesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-list',{params:{
      certificateCourseId:id
    }});
    return result.data.certificateCourses[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const fetchCertificateCoursesListById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-item-list',{params:{
      certificateCourseId:id
    }});
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchSingleCertificateCoursesById = async (id) => {
  try {
    const result = await axiosPrivate.get('/admin/certificate-course-item-list',{params:{
      certificateCourseItemId:id
    }});
    return result.data.certificateCourseItems[0];
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const addCourseIntoCertificate = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-certificate-course-item-bulk', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};
const updateCourseIntoCertificate = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-certificate-course-item-bulk', data);
    return result.data;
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



const updateCertificateCourse = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-certificate-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};


const deleteCertificateCourse = async (id) => {
  try {
    const result = await axiosPrivate.delete('/admin/update-certificate-course',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

export {
  fetchSingleCertificateCoursesById,addCourseIntoCertificate,updateCourseIntoCertificate,  fetchCertificateCoursesListById, fetchCourseTraningMode, addCertificateCourse,fetchCertificateCourses,updateCertificateCourse,deleteCertificateCourse,fetchCertificateCoursesById
}