// hooks/useTrainingLocationData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchTrainingLocation } from '@/service/traning_location.service';

import { useEffect, useState } from 'react';

const useTrainingLocationData = () => {
  const [trainingLocationData, setTrainingLocationData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrainingLocationData = async () => {
      try {
        
        // Check if user data exists in local storage
        const storedTrainingLocationData = localStorage.getItem('trainingLocationData');
        if (storedTrainingLocationData) {
        
          setTrainingLocationData(JSON.parse(storedTrainingLocationData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchTrainingLocation(); // Assuming you have an API route for user data
          const trainingLocationDataFromApi = response?.trainingLocations??[];
          setTrainingLocationData(trainingLocationDataFromApi);
          localStorage.setItem('trainingLocationData', JSON.stringify(trainingLocationDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchTrainingLocationData();

  }, []);

  return { trainingLocationData, isLoading };
};

export default useTrainingLocationData;
