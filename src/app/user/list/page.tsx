"use client";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { fetchUser } from "@/service/user.service";
import { toast } from "react-toastify";
import { axiosPublic } from "@/helper/axiosPublic";
interface Course {
  courseId: number;
  courseCode: string;
  title: string;
}
const UserList1 = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]); 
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
    return () => {};
  }, [fetchData]);

  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedCourse, setSelectedCourse] = useState<number | "">("");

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

  const course= ["ai prompt engineering", "gen ai for all", "blockchain"];

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedRows(data.map((user: any) => user.userId));
    } else {
      setSelectedRows([]);
    }
  };

  const handleRowSelection = (userId: string) => {
    setSelectedRows((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const handleAssign = () => {
    if (!selectedCourse || selectedRows.length === 0) {
      alert("Please select at least one course and user.");
      return;
    }

    const assignedData = {
      course: selectedCourse,
      users: selectedRows,
    };
    toast.success("Course Assigned Successfull")
    console.log("Assigned Data:", assignedData);
    setLoading(true)
    fetchData();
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
                  <input type="checkbox" onChange={handleSelectAll} />
                  <span className="ml-2">Select All</span>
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
                      type="checkbox"
                      checked={selectedRows.includes(item.userId)}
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
