import { axiosPrivate } from "@/helper/axiosPrivate";

const addImage = async (data) => {
  try {
    const result = await axiosPrivate.post("/admin/add-image", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const getImage = async () => {
  try {
    const result = await axiosPrivate.get("/lms/image");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchImage = async () => {
  try {
    const result = await axiosPrivate.get("/admin/image-list");
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const updateImage = async (data) => {
  try {
    const result = await axiosPrivate.put("/admin/update-image", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const uploadImage = async (data) => {
  try {
    const result = await axiosPrivate.put("/admin/upload-image", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export { addImage, getImage, fetchImage, updateImage, uploadImage };
