"use client";
import { axiosPrivate } from "@/helper/axiosPrivate";
import useInstructorData from "@/hooks/instructorData";
import useTrainingLanguageData from "@/hooks/trainingLanguageData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useTrainingModeData from "@/hooks/trainingModeData";
import useApi from "@/hooks/useApi";
import { fetchWebinarRegistration } from "@/service/webinar.service";

import { Package } from "@/types/package";
import moment from "moment";
import { usePathname,useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

const WebinarRegistrationComponent = () => {
    const router=useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const pathname = usePathname();

  const { trainingModeData } = useTrainingModeData();
  const { trainingLanguageData } = useTrainingLanguageData();
  const { trainingLocationData } = useTrainingLocationData();
  const { instructorData}=useInstructorData();
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchWebinarRegistration(
       Number( pathname.split("/")[pathname.split("/").length - 2]),
      );
      setData(result?.webinarRegistrations ?? []);
    } catch (error: any) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    //

    fetchData();

    // Cleanup function
    return () => {};
  }, []);
 
  return (
    <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1">
      <div className="max-w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr className="bg-gray-2 text-left dark:bg-meta-4">
             
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
               Name/Company name
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
              Registration Date
              </th>
             
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
               Email
              </th>
             
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Schedule
              </th>
             
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((item: any, index: number) => (
              <tr key={index}>
               
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.name}/{item.companyName}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {moment(item.registrationDate).format('YYYY-MM-DD')}
                  </h5>
                </td>
                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.email}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item?.WebinarSchedule?.scheduleName??"N/A"}
                  </h5>
                </td>
              
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WebinarRegistrationComponent;
