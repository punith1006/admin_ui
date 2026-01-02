import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CertificateComponent from "@/components/CertificateComponents/certificate_component";
import CourseComponent from "@/components/CourseComponents/course_component";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Certificate" />
      <div className="w-full flex flex-row gap-10 justify-end my-4">
     {/*} <Link
              href="/courses/certificate/entrollment"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
           Entrollments
            </Link>*/}
      <Link
              href="/courses/certificate/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
            
      </div>
      <CertificateComponent/>
    </DefaultLayout>
  );
};

export default Index;
