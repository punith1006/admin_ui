import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import InquiryComponent from "@/components/InquiryComponent/inquiry_component";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import MenuComponent from "@/components/MenuComponents/menu_component";
import PlanComponent from "@/components/PlanComponents/plan_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Inquiry" />
      < InquiryComponent/>
    </DefaultLayout>
  );
};

export default Index;
