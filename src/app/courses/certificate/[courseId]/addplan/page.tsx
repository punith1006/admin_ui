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
import {
  updateCourse,
  addCourse,
  fetchCoursesById,
} from "@/service/course.service";
import { usePathname, useSearchParams ,useRouter} from "next/navigation";
import useTechnologyData from "@/hooks/technologyData";
import useCategoryData from "@/hooks/categoryData";
import usePartnerData from "@/hooks/partnerData";
import {
  fetchCertificateCourseCostPlansById,updateCertificateCourseCostPlan,addCertificateCourseCostPlan
} from "@/service/certificate.course.cost.plan.service";

import useTrainingLanguageData from "@/hooks/trainingLanguageData";
import useTrainingModeData from "@/hooks/trainingModeData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useInstructorData from "@/hooks/instructorData";
import CommonPicker from "@/components/common/commonPicker";
import useofferData from "@/hooks/offerData";

const Add = () => {
  const router=useRouter();
  const { offerData } = useofferData();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const formik = useFormik({
    initialValues: {
      planName: "",
      planDescription: "",
      planPrice: "",
      offer: "",
    },
    validationSchema: Yup.object({
      planName: Yup.string().required("Required"),
      planDescription: Yup.string().required("Required"),
      planPrice: Yup.string().required("Required"),
      // offer: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateCertificateCourseCostPlan({
            certificateCourseCostPlanId: Number(searchParams.get("id")),
            planName: values.planName,
            planDescription: values.planDescription,
            planPrice: values.planPrice,

            offerId:values.offer.length==0?null: offerData.find((e: any) => e.offerName == values.offer)
              .offerId,

            isActive: enabled,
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
    if (searchParams.get("id")&&offerData.length!=0) {
      fetchCertificateCourseCostPlansById(parseInt(searchParams.get("id") ?? "0")).then(
        (e) => {
          console.log("what is the plan",e);
          setEnabled(e.isActive);
          formik.setValues({
            offer:e?.offerId? offerData.find((data: any) => data.offerId == e.offerId)
              .offerName:"",
            planName: e.planName,
            planDescription: e.planDescription,
            planPrice: e.planPrice,
          });
        },
      );
    }
  }, [offerData]);
  const [enabled, setEnabled] = useState(false);
  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={
          searchParams.get("id") ? "Edit Course Plan" : "Add Course Plan"
        }
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Plan Name
                    </label>
                    <input
                      {...formik.getFieldProps("planName")}
                      type="text"
                      placeholder="Enter your plan name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.planName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.planName}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Plan Description
                    </label>
                    <input
                      {...formik.getFieldProps("planDescription")}
                      type="text"
                      placeholder="Enter your plan description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.planDescription ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.planDescription}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Plan Price
                    </label>
                    <input
                      {...formik.getFieldProps("planPrice")}
                      type="number"
                      placeholder="Enter your plan price"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.planPrice ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.planPrice}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Offer
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("offer")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {offerData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.offerName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.offerName}
                          </option>
                        ))}
                      </select>

                      <span className="absolute right-4 top-1/2 z-10 -translate-y-1/2">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g opacity="0.8">
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M5.29289 8.29289C5.68342 7.90237 6.31658 7.90237 6.70711 8.29289L12 13.5858L17.2929 8.29289C17.6834 7.90237 18.3166 7.90237 18.7071 8.29289C19.0976 8.68342 19.0976 9.31658 18.7071 9.70711L12.7071 15.7071C12.3166 16.0976 11.6834 16.0976 11.2929 15.7071L5.29289 9.70711C4.90237 9.31658 4.90237 8.68342 5.29289 8.29289Z"
                              fill="#637381"
                            ></path>
                          </g>
                        </svg>
                      </span>
                    </div>
                    {formik.errors?.offer ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offer}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Active
                    </label>
                    <Switch enabled={enabled} setEnabled={setEnabled} />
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
