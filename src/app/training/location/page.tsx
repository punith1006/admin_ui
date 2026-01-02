import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import FeatureCustomerComponent from "@/components/FeatureCustomerComponents/feature_customer_component";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import PartnerComponent from "@/components/PartnerComponents/partner_component";
import TrainingLanguageComponent from "@/components/TrainingLanguageComponents/training_language_component";
import TrainingLocationComponent from "@/components/TrainingLocationComponents/training_location_component";
import Link from "next/link";


const Index= () => {
  return (
    <DefaultLayout>
      <Breadcrumb  pageName="Training Language Component" />
      <div className="w-full flex flex-row justify-end my-4">
      <Link
              href="/training/location/add"
              className="inline-flex items-center justify-center rounded-md border border-primary px-10 py-4 text-center font-medium text-primary hover:bg-opacity-90 lg:px-8 xl:px-10"
            >
             Add
            </Link>
      </div>
      <TrainingLocationComponent/>
    </DefaultLayout>
  );
};

export default Index;
