import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import CourseComponent from "@/components/CourseComponents/course_component";

import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Link from "next/link";


const CarBrandPage= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Course" />
     
      <CourseComponent/>
    </DefaultLayout>
  );
};

export default CarBrandPage;
