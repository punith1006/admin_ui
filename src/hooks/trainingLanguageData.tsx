// hooks/useTrainingLanguageData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchTrainingLanguage } from '@/service/traning_language.service';

import { useEffect, useState } from 'react';

const useTrainingLanguageData = () => {
  const [trainingLanguageData, setTrainingLanguageData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrainingLanguageData = async () => {
      try {
        
        // Check if user data exists in local storage
        const storedTrainingLanguageData = localStorage.getItem('trainingLanguageData');
        if (storedTrainingLanguageData) {
       
          setTrainingLanguageData(JSON.parse(storedTrainingLanguageData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchTrainingLanguage(); // Assuming you have an API route for user data
          const trainingLanguageDataFromApi = response?.trainingLanguages??[];
          setTrainingLanguageData(trainingLanguageDataFromApi);
          localStorage.setItem('trainingLanguageData', JSON.stringify(trainingLanguageDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchTrainingLanguageData();

  }, []);

  return { trainingLanguageData, isLoading };
};

export default useTrainingLanguageData;
