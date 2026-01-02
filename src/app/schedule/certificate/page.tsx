"use client";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CertificateScheduleComponent from "@/components/CertificateComponents/certificate_schedule_component";
import CourseComponent from "@/components/CourseComponents/course_component";
import CoursePlanComponent from "@/components/CourseComponents/course_plan_component";
import CourseScheduleComponent from "@/components/CourseComponents/course_schedule_component";
import CourseContentUpdateComponent from "@/components/FileUpdateComponent";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const Index = () => {
  const pathname = usePathname();
  return (
    <DefaultLayout>
      <h2 className="my-2 text-title-md2 font-semibold text-black dark:text-white">
        {"Certificate Shedule"}
      </h2>
      <div className="my-4 flex w-full flex-row justify-end">
        <Link
          href={`${pathname}/add`}
          className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
        >
          Add Scheudle
        </Link>
      </div>
      <CertificateScheduleComponent showAll={true} />
    
    </DefaultLayout>
  );
};

export default Index;
