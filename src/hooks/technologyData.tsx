// hooks/useTechnologyData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchTechnology } from '@/service/technology.service';
import { useEffect, useState } from 'react';


const useTechnologyData = () => {
  const [technologyData, setTechnologyData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTechnologyData = async () => {
      try {
        // Check if user data exists in local storage
        const storedTechnologyData = localStorage.getItem('technologyData');
        if (storedTechnologyData) {
         
          setTechnologyData(JSON.parse(storedTechnologyData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchTechnology(); // Assuming you have an API route for user data
          const technologyDataFromApi = response??[];
          setTechnologyData(technologyDataFromApi);
          localStorage.setItem('technologyData', JSON.stringify(technologyDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchTechnologyData();

  }, []);

  return { technologyData, isLoading };
};

export default useTechnologyData;
