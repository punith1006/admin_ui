import { axiosPrivate } from "@/helper/axiosPrivate";

const addCustomCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-custom-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCustomCourseEnrollments = async () => {
  try {
    const result = await axiosPrivate.get("/admin/custom-course-enrollment");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCustomCourseEnrollmentsById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/custom-course-enrollment", {
      params: {
        courseEnrollmentId: id,
      },
    });
    return result.data.customCourseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCustomCourseEnrollmentOrderDetails = async () => {
  try {
    const result = await axiosPrivate.get(
      "/admin/custom-course-enrollment-order-list",
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateCustomCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-custom-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCustomCourseEnrollment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-custom-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCustomCourseEnrollment,
  fetchCustomCourseEnrollments,
  updateCustomCourseEnrollment,
  deleteCustomCourseEnrollment,
  fetchCustomCourseEnrollmentsById,
  fetchCustomCourseEnrollmentOrderDetails,
};
