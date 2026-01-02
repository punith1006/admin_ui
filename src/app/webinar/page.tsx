import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CourseComponent from "@/components/CourseComponents/course_component";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import WebinarComponent from "@/components/webinarComponents/webinar_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Webinar" />
      <div className="w-full flex flex-row justify-end my-4">
      <Link
              href="/webinar/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
      </div>
      <WebinarComponent/>
    </DefaultLayout>
  );
};

export default Index;
