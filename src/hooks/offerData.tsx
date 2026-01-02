import { axiosPrivate } from '@/helper/axiosPrivate';
import { fetchOfferCourse } from '@/service/offer_course.service';
import { useEffect, useState } from 'react';

const useOfferData = () => {
  const [offerData, setOfferData] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOfferData = async () => {
      try {
        // Check if offer data exists in local storage
        const storedOfferData = localStorage.getItem('offerData');
        if (storedOfferData) {
          console.log("Offer data from local storage:", JSON.parse(storedOfferData));
          setOfferData(JSON.parse(storedOfferData));
          setIsLoading(false);
        } else {
          // Fetch offer data from API
          const response = await fetchOfferCourse();
          const offerDataFromApi = response?.Offer ?? [];
          setOfferData(offerDataFromApi);
          localStorage.setItem('offerData', JSON.stringify(offerDataFromApi));
          setIsLoading(false);
        }
      } catch (error) {
        console.error('Error fetching offer data:', error);
        setIsLoading(false);
      }
    };

    fetchOfferData();
  }, []);

  return { offerData, isLoading };
};

export default useOfferData;
