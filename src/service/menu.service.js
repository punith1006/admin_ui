import { axiosPrivate } from "@/helper/axiosPrivate";



const addMenu = async (data) => {
  try {
    const result = await axiosPrivate.post('/admin/add-menu', data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};

const fetchMenu = async () => {
  try {
    const result = await axiosPrivate.get('/admin/menu-list');
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};







const updateMenu = async (data) => {
  try {
    const result = await axiosPrivate.put('/admin/update-menu',data);
    return result.data;
  } catch (e) {
   
    throw new Error(e.toString());
  }
};



export {
    addMenu,fetchMenu,updateMenu
}