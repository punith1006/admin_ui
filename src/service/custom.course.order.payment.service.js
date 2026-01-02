import { axiosPrivate } from "@/helper/axiosPrivate";

const addCustomCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-custom-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCustomCourseOrderPayments = async () => {
  try {
    const result = await axiosPrivate.get("/admin/custom-course-order-payment");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCustomCourseOrderPaymentsById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/custom-course-order-payment", {
      params: {
        orderId: id,
      },
    });
    return result.data.courseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};


const updateCustomCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-custom-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCustomCourseOrderPayment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-custom-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCustomCourseOrderPayment,
  fetchCustomCourseOrderPayments,
  updateCustomCourseOrderPayment,
  deleteCustomCourseOrderPayment,
  fetchCustomCourseOrderPaymentsById,
};
