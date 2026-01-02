import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CertificateEntrollment from "@/components/CertificateComponents/certificate_entrollment";
import CourseComponent from "@/components/CourseComponents/course_component";
import CourseEntrollment from "@/components/CourseComponents/course_entrollment";
import CustomComponent from "@/components/CustomComponents/custom_component";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Course Entrollment" />
    
      <CourseEntrollment/>
    </DefaultLayout>
  );
};

export default Index;
