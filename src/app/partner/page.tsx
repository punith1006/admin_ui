import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import PartnerComponent from "@/components/PartnerComponents/partner_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Partner" />
      <div className="w-full flex flex-row justify-end my-4">
      <Link
              href="/partner/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
      </div>
      <PartnerComponent/>
    </DefaultLayout>
  );
};

export default Index;
