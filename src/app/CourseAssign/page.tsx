"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { fetchUser } from "@/service/user.service";
import { toast } from "react-toastify";
import { axiosPublic } from "@/helper/axiosPublic";
import { date } from "yup";

interface Course {
  courseId: number;
  courseCode: string;
  title: string;
  courseCostPlanId:number;
  CourseCostPlans:any
}

const UserList1 = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState<number | null>(null); 
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<number | "">("");

  const router = useRouter();

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const result = await fetchUser();
      setData(result?.users ?? []);
    } catch (error: any) {
      setError(error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const fetchCourses = async () => {
    try {
      const result = await axiosPublic.get<{ courses: Course[] }>("/lms/course-details");
      setCourses(result.data.courses);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleRowSelection = (userId: number) => {
    setSelectedUser((prev) => (prev === userId ? null : userId));
  };
  const handleAssign = async () => {
    if (!selectedCourse || !selectedUser) {
      alert("Please select a course and a user.");
      return;
    }
  
    const selectedCourseDetails = courses.find(
      (course) => course.courseId === selectedCourse
    );
    if (!selectedCourseDetails) {
      alert("Invalid course selection.");
      return;
    }
  
    const date = new Date().toISOString();
    const assignedData = {
      userId: selectedUser, 
      courseId: selectedCourse,
      courseCostPlanId: selectedCourseDetails?.CourseCostPlans[0].courseCostPlanId ?? null, 
      enrollmentReference: selectedCourseDetails.title, 
      enrollmentDate: date, 
      isValid: true,
    };
    try {
      const sessionData = JSON.parse(localStorage.getItem("session") || "{}");
      const accessToken = sessionData.accessToken;
      // const uc=await axiosPublic.get("/admin/course-enrollment",{
      //   headers: {
      //     Authorization: `Bearer ${accessToken}`,
      //   },
      // });
      const res = await axiosPublic.post(
        "/admin/admin-course-enrollment",
        assignedData,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      );
  
      toast.success("Course Assigned Successfully");
  
      setLoading(true);
      fetchData();
    } catch (error) {
      console.error("Error assigning course:", error);
      toast.error("Failed to assign course. Please try again.");
    }
  };
   
  
    
  return (
    <DefaultLayout>
      <Breadcrumb pageName="Assign Course" />
      <div className="mb-4">
        <select
          className="border rounded px-3 py-2 cursor-pointer"
          value={selectedCourse}
          onChange={(e) => setSelectedCourse(Number(e.target.value))}
        >
          <option value="" disabled>
            Select a course
          </option>
          {courses.map((course) => (
            <option key={course.courseId} value={course.courseId}>
              {course.title}
            </option>
          ))}
        </select>
        <button
          onClick={handleAssign}
          className="ml-4 inline-flex items-center justify-center rounded-md border border-primary px-6 py-2 text-center font-medium text-primary hover:bg-opacity-90"
        >
          Assign
        </button>
      </div>
      <div className="rounded-sm border border-stroke bg-white px-5 pb-2.5 pt-6 shadow-default dark:border-strokedark dark:bg-boxdark sm:px-7.5 xl:pb-1 mt-5">
        <div className="max-w-full overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr className="bg-gray-2 text-left dark:bg-meta-4">
                <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white xl:pl-11">
                  Select
                </th>
                <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                  Email
                </th>
                <th className="min-w-[150px] px-4 py-4 font-bold text-black dark:text-white">
                  Name
                </th>
              </tr>
            </thead>
            <tbody>
              {(data ?? []).map((item: any) => (
                <tr key={item.userId}>
                  <td className="border-b border-[#eee] px-4 py-5 pl-9 dark:border-strokedark xl:pl-11">
                    <input
                      type="radio"
                      name="userSelection"
                      checked={selectedUser === item.userId}
                      onChange={() => handleRowSelection(item.userId)}
                    />
                  </td>
                  <td className="border-b border-[#eee] px-4 py-5 text-black dark:border-strokedark dark:text-white">
                    {item.email}
                  </td>
                  <td className="border-b border-[#eee] px-4 py-5 text-black dark:border-strokedark dark:text-white ">
                    {item.firstName} {item.lastName}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default UserList1;
