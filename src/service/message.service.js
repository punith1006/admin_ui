import { axiosPrivate } from "@/helper/axiosPrivate";



const addMessage = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-notification', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchMessages = async () => {
  try {
    const result = await axiosPrivate.get('/lms/notification');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};







const updateMessage = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-notification',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
    addMessage,fetchMessages,updateMessage
}