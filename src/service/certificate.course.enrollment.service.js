import { axiosPrivate } from "@/helper/axiosPrivate";

const addCertificateCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-certificate-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCertificateCourseEnrollments = async () => {
  try {
    const result = await axiosPrivate.get(
      "/admin/certificate-course-enrollment",
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCertificateCourseEnrollmentsById = async (id) => {
  try {
    const result = await axiosPrivate.get(
      "/admin/certificate-course-enrollment",
      {
        params: {
          courseEnrollmentId: id,
        },
      },
    );
    return result.data.certificateCourseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCertificateCourseEnrollmentOrderDetails = async () => {
  try {
    const result = await axiosPrivate.get(
      "/admin/certificate-course-enrollment-order-list",
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateCertificateCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-certificate-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCertificateCourseEnrollment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-certificate-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCertificateCourseEnrollment,
  fetchCertificateCourseEnrollments,
  updateCertificateCourseEnrollment,
  deleteCertificateCourseEnrollment,
  fetchCertificateCourseEnrollmentsById,
  fetchCertificateCourseEnrollmentOrderDetails,
};
