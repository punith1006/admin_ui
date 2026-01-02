"use client";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Switch from "@/components/common/Switch";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useState, useEffect } from "react";
import {   addTrainingLocation,fetchTrainingLocation,updateTrainingLocation} from "@/service/traning_location.service";


import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { fetchOfferPlan } from "@/service/offer_plan.service";
import { fetchOfferType } from "@/service/offer_type.service";
import CommonPicker from "@/components/common/commonPicker";

const Add = () => {
  const [offerPlan, setOfferPlan] = useState<any>([]);
  const [offerType, setOfferType] = useState<any>([]);

  const searchParams = useSearchParams();
const router=useRouter()
  const formik = useFormik({
    initialValues: {
      offerName: "",
      address:""
    
    },
    validationSchema: Yup.object({
      offerName: Yup.string().required("Required"),
      address:Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateTrainingLocation({
            trainingLocationId:Number(searchParams.get("id")),
            offerName: values.offerName,
           address:values.address,
            isActive: active,
          
          });
        } else {
          await addTrainingLocation({
          
            offerName: values.offerName,
            address:values.address,
             isActive: active,
       
          });
        }
        router.back();
      } catch (error: any) {
        // toast.error(error?.message ?? "Something went wrong");
      }

      //
    },
  });
  useEffect(() => {
   

    if (searchParams.get("id")) {
      fetchTrainingLocation().then((result) => {
        const e = (result?.trainingLocations ?? []).find(
          (e: any) => e.trainingLanguageId == parseInt(searchParams.get("id") ?? "0"),
        );

        setActive(e.isActive);
        formik.setValues({
          offerName: e.offerName,
         address:e.address
        });
      });
    }
  }, []);

  const [active, setActive] = useState(false);

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Partner" : "Add Partner"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Name
                    </label>
                    <input
                      {...formik.getFieldProps("offerName")}
                      type="text"
                      placeholder="Enter your name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.offerName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offerName}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                  Address
                    </label>
                    <input
                      {...formik.getFieldProps("address")}
                      type="text"
                      placeholder="Enter your address"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.address ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.address}
                      </div>
                    ) : null}
                  </div>
                </div>
               
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Active
                    </label>
                    <Switch enabled={active} setEnabled={setActive} />
                  </div>
                </div>
                <button className="flex w-full justify-center rounded bg-primary p-3 font-medium text-gray hover:bg-opacity-90">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </DefaultLayout>
  );
};

export default Add;
