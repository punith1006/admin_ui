import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import MenuComponent from "@/components/MenuComponents/menu_component";
import PlanComponent from "@/components/PlanComponents/plan_component";
import UserCourseComponent from "@/components/UserCoursesComponent/user_course_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="User Courses" />
   
      <UserCourseComponent/>
    </DefaultLayout>
  );
};

export default Index;
