import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CourseComponent from "@/components/CourseComponents/course_component";
import CustomComponent from "@/components/CustomComponents/custom_component";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Custom Course Entrollment" />
    
      <CustomComponent/>
    </DefaultLayout>
  );
};

export default Index;
