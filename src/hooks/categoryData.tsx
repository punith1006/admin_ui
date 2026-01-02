// hooks/useCategoryData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchCategory } from '@/service/category.service';
import { useEffect, useState } from 'react';


const useCategoryData = () => {
  const [categoryData, setCategoryData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        
        // Check if user data exists in local storage
        const storedCategoryData = localStorage.getItem('categoryData');
        if (storedCategoryData) {
        
          setCategoryData(JSON.parse(storedCategoryData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchCategory(); // Assuming you have an API route for user data
          const categoryDataFromApi = response?.CourseCategory??[];
          setCategoryData(categoryDataFromApi);
          localStorage.setItem('categoryData', JSON.stringify(categoryDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchCategoryData();

  }, []);

  return { categoryData, isLoading };
};

export default useCategoryData;
