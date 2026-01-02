// hooks/usePartnerData.js


import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchPartners } from '@/service/partner.service';
import { useEffect, useState } from 'react';


const usePartnerData = () => {
  const [partnerData, setPartnerData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    console.log("fetch partnerData");
    const fetchPartnerData = async () => {
      try {
        // Check if user data exists in local storage
        const storedPartnerData = localStorage.getItem('partnerData');
        if (storedPartnerData) {
        
          setPartnerData(JSON.parse(storedPartnerData));
          setIsLoading(false);
        } else {
          // Fetch user data from API using Axios
          const response = await fetchPartners(); // Assuming you have an API route for user data
          const partnerDataFromApi = response?.partners??[];
          setPartnerData(partnerDataFromApi);
          localStorage.setItem('partnerData', JSON.stringify(partnerDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching user data:', error);
        setIsLoading(false);
      }
    };

    fetchPartnerData();

  }, []);

  return { partnerData, isLoading };
};

export default usePartnerData;
