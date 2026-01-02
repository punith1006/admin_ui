import { axiosPrivate } from "@/helper/axiosPrivate";

const addCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCourseOrderPayments = async () => {
  try {
    const result = await axiosPrivate.get("/admin/course-order-payment");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCourseOrderPaymentsById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/course-order-payment", {
      params: {
        orderId: id,
      },
    });
    return result.data.courseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};


const updateCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCourseOrderPayment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCourseOrderPayment,
  fetchCourseOrderPayments,
  updateCourseOrderPayment,
  deleteCourseOrderPayment,
  fetchCourseOrderPaymentsById,
};
