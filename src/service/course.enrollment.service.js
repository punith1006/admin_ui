import { axiosPrivate } from "@/helper/axiosPrivate";

const addCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCourseEnrollments = async () => {
  try {
    const result = await axiosPrivate.get("/admin/course-enrollment");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCourseEnrollmentsById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/course-enrollment", {
      params: {
        courseEnrollmentId: id,
      },
    });
    return result.data.courseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCourseEnrollmentOrderDetails = async () => {
  try {
    const result = await axiosPrivate.get(
      "/admin/course-enrollment-order-list",
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const updateCourseEnrollment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCourseEnrollment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-course-enrollment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCourseEnrollment,
  fetchCourseEnrollments,
  fetchCourseEnrollmentOrderDetails,
  updateCourseEnrollment,
  deleteCourseEnrollment,
  fetchCourseEnrollmentsById,
};
