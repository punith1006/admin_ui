import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import MenuComponent from "@/components/MenuComponents/menu_component";
import TrainingModeComponent from "@/components/TrainingModeComponents/training_mode_component";

import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Course Offer Plan" />
      <div className="w-full flex flex-row justify-end my-4">
      <Link
              href="/offer/plan/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
      </div>
      <TrainingModeComponent/>
    </DefaultLayout>
  );
};

export default Index;
