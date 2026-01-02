import { axiosPrivate } from "@/helper/axiosPrivate";

const addWebinar = async (data) => {
  try {
    const result = await axiosPrivate.post("/admin/add-webinar", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchWebinar = async (data) => {
  try {
    const result = await axiosPrivate.get("/admin/webinar-list", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchWebinarById = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/webinar-list", {params:{
      webinarId:id
    }});
    return result.data.webinars[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateWebinar = async (data) => {
  try {
    const result = await axiosPrivate.put("/admin/update-webinar", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const addWebinarContent = async (data) => {
  try {
    const result = await axiosPrivate.post("/admin/add-webinar-content", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchWebinarContent = async (data) => {
  try {
    const result = await axiosPrivate.get("/admin/webinar-content", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateWebinarContent = async (data) => {
  try {
    const result = await axiosPrivate.post(
      "/admin/update-webinar-content",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const addWebinarSchedule = async (data) => {
  try {
    const result = await axiosPrivate.post("/admin/add-webinar-schedule", data);
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchWebinarSchedule = async (id) => {
  try {
    const result = await axiosPrivate.get("/lms/webinar-schedule",  {params:{
      webinarId:id
    }});
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const fetchWebinarScheduleById = async (id) => {
  try {
    const result = await axiosPrivate.get("/lms/webinar-schedule",  {params:{
      webinarScheduleId:id
    }});
    return result.data.webinarSchedule[0];
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateWebinarSchedule = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-webinar-schedule",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

const fetchWebinarRegistration = async (id) => {
  try {
    const result = await axiosPrivate.get("/admin/webinar-registration", {params:{
      webinarId:id
    }});
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};
const updateWebinarRegistration = async (data) => {
  try {
    const result = await axiosPrivate.put(
      "/admin/update-webinar-registration",
      data,
    );
    return result.data;
  } catch (e) {
    throw new Error(e.toString());
  }
};

export {
  addWebinar,
  fetchWebinar,
  updateWebinar,
  fetchWebinarById,
  fetchWebinarScheduleById,
  addWebinarContent,
  fetchWebinarContent,
  updateWebinarContent,
  addWebinarSchedule,
  fetchWebinarSchedule,
  updateWebinarSchedule,
  fetchWebinarRegistration,
  updateWebinarRegistration,
};
