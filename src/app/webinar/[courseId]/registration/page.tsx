"use client";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CourseComponent from "@/components/CourseComponents/course_component";
import CoursePlanComponent from "@/components/CourseComponents/course_plan_component";
import CourseScheduleComponent from "@/components/CourseComponents/course_schedule_component";
import CourseContentUpdateComponent from "@/components/FileUpdateComponent";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import WebinarRegistrationComponent from "@/components/webinarComponents/webinar_registration";
import WebinarScheduleComponent from "@/components/webinarComponents/webinar_schedule_component";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const Index = () => {
  const pathname = usePathname();
  return (
    <DefaultLayout>
      <h2 className="my-2 text-title-md2 font-semibold text-black dark:text-white">
        {"Webinar Registration"}
      </h2>
     
      <WebinarRegistrationComponent />
     
    </DefaultLayout>
  );
};

export default Index;
