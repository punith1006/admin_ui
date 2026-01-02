// hooks/useTrainingModeData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchTrainingMode } from '@/service/traning_mode.service';

import { useEffect, useState } from 'react';

const useTrainingModeData = () => {
  const [trainingModeData, setTrainingModeData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrainingModeData = async () => {
      try {
        
        // Check if user data exists in local storage
        const storedTrainingModeData = localStorage.getItem('trainingModeData');
        if (storedTrainingModeData) {
        
          setTrainingModeData(JSON.parse(storedTrainingModeData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchTrainingMode(); // Assuming you have an API route for user data
          const trainingModeDataFromApi = response?.trainingModes??[];
          setTrainingModeData(trainingModeDataFromApi);
          localStorage.setItem('trainingModeData', JSON.stringify(trainingModeDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchTrainingModeData();

  }, []);

  return { trainingModeData, isLoading };
};

export default useTrainingModeData;
