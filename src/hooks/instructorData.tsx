// hooks/useInstructorData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchInstructor } from '@/service/instructor.service';

import { useEffect, useState } from 'react';

const useInstructorData = () => {
  const [instructorData, setInstructorData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchInstructorData = async () => {
      try {
        
        // Check if user data exists in local storage
        const storedInstructorData = localStorage.getItem('instructorData');
        if (storedInstructorData) {
       
          setInstructorData(JSON.parse(storedInstructorData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchInstructor(); // Assuming you have an API route for user data
          const instructorDataFromApi = response?.instructors??[];
          setInstructorData(instructorDataFromApi);
          localStorage.setItem('instructorData', JSON.stringify(instructorDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchInstructorData();

  }, []);

  return { instructorData, isLoading };
};

export default useInstructorData;
