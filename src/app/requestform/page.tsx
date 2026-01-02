import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import RequestFormComponent from "@/components/RequestFormComponents/request_form_component";

import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Request Form" />
      <RequestFormComponent/>
    </DefaultLayout>
  );
};

export default Index;
