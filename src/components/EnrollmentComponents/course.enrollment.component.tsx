"use client";
import { axiosPrivate } from "@/helper/axiosPrivate";
import useApi from "@/hooks/useApi";
import { fetchCourseEnrollmentOrderDetails } from "@/service/course.enrollment.service";

import { Package } from "@/types/package";
import moment from "moment";
import { useState, useEffect, useCallback } from "react";
import { toast } from "react-toastify";

const CourseComponent = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchCourseEnrollmentOrderDetails();
      setData(result?.enrollments ?? []);
    } catch (error: any) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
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
              <th className="min-w-[80px] px-4 py-4 font-bold text-black dark:text-white xl:pl-11">
                Name
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Course Name
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                category
              </th>
              <th className="px-4 py-4 font-bold text-black dark:text-white">
                partner
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Schedule Name
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Shedule Start Date
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                orderId
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                amount
              </th>
              <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                Enrollment Date
              </th>
            </tr>
          </thead>
          <tbody>
            {(data ?? []).map((item: any, index: number) => (
              <tr key={index}>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.firstName}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.title}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.category}
                  </h5>
                </td>                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.partner}
                  </h5>
                </td>                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.scheduleName}
                  </h5>
                </td>                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.startDate}
                  </h5>
                </td>                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.orderId}
                  </h5>
                </td>                
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.amount}
                  </h5>
                </td>
                <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                  <h5 className="font-medium text-black dark:text-white">
                    {item.enrollmentDate}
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

export default CourseComponent;
