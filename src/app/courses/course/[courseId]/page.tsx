"use client";

import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CourseComponent from "@/components/CourseComponents/course_component";
import CoursePlanComponent from "@/components/CourseComponents/course_plan_component";
import CourseScheduleComponent from "@/components/CourseComponents/course_schedule_component";
import CourseContentUpdateComponent from "@/components/FileUpdateComponent";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Index = () => {
  const pathname = usePathname();

  return (
    <DefaultLayout>
      {/* <h2 className="my-2 text-title-md2 font-semibold text-black dark:text-white">
        {"Course Schedule"}
      </h2> */}
      {/* <div className="my-4 flex w-full flex-row justify-end">
        <Link
          href={`${pathname}/addschedule`}
          className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
        >
          Add Schedule
        </Link>
      </div>
      <CourseScheduleComponent showAll={false} />  */}
      <div className="my-10">
        <CourseContentUpdateComponent
          courseId={pathname.split("/")[pathname.split("/").length-1]} 
        />
      </div>
      <h2 className="my-2 text-title-md2 font-semibold text-black dark:text-white">
        {"Course Plan"}
      </h2>
     <CoursePlanComponent />
    </DefaultLayout>
  );
};

export default Index;
