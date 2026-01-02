import { axiosPrivate } from "@/helper/axiosPrivate";

const addCertificateCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/add-certificate-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchCertificateCourseOrderPayments = async () => {
  try {
    const result = await axiosPrivate.get("/admin/certificate-course-order-payment");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchCertificateCourseOrderPaymentsById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/certificate-course-order-payment", {
      params: {
        orderId: id,
      },
    });
    return result.data.courseEnrollments[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};


const updateCertificateCourseOrderPayment = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-certificate-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const deleteCertificateCourseOrderPayment = async (id) => {
  try {
    const result = await axiosPrivate.delete(
      "/admin/update-certificate-course-order-payment",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addCertificateCourseOrderPayment,
  fetchCertificateCourseOrderPayments,
  updateCertificateCourseOrderPayment,
  deleteCertificateCourseOrderPayment,
  fetchCertificateCourseOrderPaymentsById,
};
