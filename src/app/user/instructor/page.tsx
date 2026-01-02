import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import InstructorComponent from "@/components/InstructorComponent/instructor_component";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import MenuComponent from "@/components/MenuComponents/menu_component";
import PlanComponent from "@/components/PlanComponents/plan_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Instructor" />
      <div className="w-full flex flex-row justify-end my-4">
      <Link
              href="/user/instructor/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
      </div>
      <InstructorComponent/>
    </DefaultLayout>
  );
};

export default Index;
