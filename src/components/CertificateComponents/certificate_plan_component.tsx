"use client";
import { axiosPrivate } from "@/helper/axiosPrivate";
import useInstructorData from "@/hooks/instructorData";
import useofferData from "@/hooks/offerData";
import useTrainingLanguageData from "@/hooks/trainingLanguageData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useTrainingModeData from "@/hooks/trainingModeData";
import useApi from "@/hooks/useApi";
import { fetchCertificateCourseCostPlans } from "@/service/certificate.course.cost.plan.service";

import { Package } from "@/types/package";
import moment from "moment";
import { usePathname ,useRouter} from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";


const CertificatePlanComponent = () => {
  const router=useRouter();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const pathname = usePathname();

  const { trainingModeData } = useTrainingModeData();
const {offerData}=useofferData();
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchCertificateCourseCostPlans(
        Number(pathname.split("/")[pathname.split("/").length - 1]),
      );
      setData(result?.certificateCourseCostPlans ?? []);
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
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white xl:pl-11">
                Training Mode
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
              Plan Name
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
              Plan Description
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
              Plan Price
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Offer
              </th>
            
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                isActive
              </th>
              <th className="px-4 py-4 font-bold text-black dark:text-white">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((item: any, index: number) => (
              <tr key={index}>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {!item?.trainingModeId?"N/A": trainingModeData.filter((e:any)=>e.trainingModeId==item?.trainingModeId).length==0?"N/A":trainingModeData.filter((e:any)=>e.trainingModeId==item?.trainingModeId)[0].trainingModeTitle}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.planName??"N/A"}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.planDescription??"N/A"}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.planPrice??"N/A"}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {!item?.offerId?"N/A": offerData.filter((e:any)=>e.offerId==item?.offerId).length==0?"N/A":offerData.filter((e:any)=>e.offerId==item?.offerId)[0].offerName}
                  </h5>
                </td>
              
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                  {`${item.isActive?"Active":"Inactive"}`}
                  </h5>
                </td>

                <td className="border-b border-[#eee] px-4 py-5 dark:border-strokedark">
                  <div className="flex items-center space-x-3.5">
                    <button
                      onClick={(e) => {
                        router.push( `${pathname}/addplan?id=${item.certificateCourseCostPlanId}`);
                      }}
                      className="hover:text-primary"
                    >
                      Edit
                    </button>
                
                
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CertificatePlanComponent;
