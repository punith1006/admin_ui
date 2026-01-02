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
  addOfferCourse,
  fetchOfferCourse,
  updateOfferCourse,
} from "@/service/offer_course.service";
import moment from "moment";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { fetchOfferPlan } from "@/service/offer_plan.service";
import { fetchOfferType } from "@/service/offer_type.service";
import CommonPicker from "@/components/common/commonPicker";
import CommonPickerOne from "@/components/common/commonPickerone";
const Add = () => {
  const [offerPlan, setOfferPlan] = useState<any>([]);
  const [offerType, setOfferType] = useState<any>([]);

  const searchParams = useSearchParams();
const router=useRouter();
  const formik = useFormik({
    initialValues: {
      offerName: "",

      offerType: "",
      offerPlan: "",
      offerPercentage: "",
      offerPrice: "",
      startDate: "",
      endDate: "",
    },
    validationSchema: Yup.object({
      offerName: Yup.string().required("Required"),
      offerType: Yup.string().required("Required"),
      offerPlan: Yup.string().required("Required"),
      offerPercentage: Yup.string().required("Required"),
      offerPrice: Yup.string().required("Required"),
      startDate: Yup.string().required("Required"),
      endDate: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateOfferCourse({
            offerId: Number(searchParams.get("id")),
            offerName: values.offerName,
            offerDescription: "",
            offerPercentage: Number(values.offerPercentage),
            offerPrice: Number(values.offerPrice),
            offerTypeId: (offerType??[]).find((e:any)=>e.typeName==values.offerType)?.offerTypeId??null,
            offerPlanId:  (offerPlan??[]).find((e:any)=>e.planName==values.offerPlan)?.offerPlanId??null,
            isActive: active,
            startDate: values.startDate,
            endDate: values.endDate,
          });
        } else {
          await addOfferCourse({
          
            offerName: values.offerName,
            offerDescription: "",
            offerPercentage: Number(values.offerPercentage),
            offerPrice: Number(values.offerPrice),
            offerTypeId: (offerType??[]).find((e:any)=>e.typeName==values.offerType)?.offerTypeId??null,
            offerPlanId:  (offerPlan??[]).find((e:any)=>e.planName==values.offerPlan)?.offerPlanId??null,
            isActive: active,
            startDate: values.startDate,
            endDate: values.endDate,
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
    fetchOfferPlan().then((e) => setOfferPlan(e?.OfferPlan ?? []));
    fetchOfferType().then((e) => setOfferType(e?.OfferType ?? []));

    if (searchParams.get("id")) {
      fetchOfferCourse().then((result) => {
        const e = (result?.Offer ?? []).find(
          (e: any) => e.offerId == parseInt(searchParams.get("id") ?? "0"),
        );

        setActive(e.isActive);
        formik.setValues({
          offerName: e.offerName,
          offerPercentage: e.offerPercentage.toString(),
          offerPrice: e.offerPrice.toString(),
          offerType:e.OfferType.typeName,
          offerPlan: e.OfferPlan.planName,
       
          startDate:moment(e.startDate).format("YYYY-MM-DD") ,
          endDate: moment(e.endDate).format("YYYY-MM-DD") 
        });
      });
    }
  }, []);

  const [active, setActive] = useState(false);

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Offer" : "Add Offer"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Offer Name
                    </label>
                    <input
                      {...formik.getFieldProps("offerName")}
                      type="text"
                      placeholder="Enter your offer name"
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
                      Offer Type
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("offerType")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {offerType.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.typeName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.typeName}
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
                    {formik.errors?.offerType ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offerType}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Offer Plan
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("offerPlan")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {offerPlan.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.planName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.planName}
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
                    {formik.errors?.offerPlan ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offerPlan}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Offer Percentage
                    </label>
                    <input
                      {...formik.getFieldProps("offerPercentage")}
                      type="number"
                      placeholder="Enter your offer percentage"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.offerPercentage ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offerPercentage}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Offer Price
                    </label>
                    <input
                      {...formik.getFieldProps("offerPrice")}
                      type="number"
                      placeholder="Enter your offer price"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.offerPrice ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.offerPrice}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <CommonPickerOne
                     form={formik.getFieldProps("startDate")}
                      heading={"Start Date"}
                      onChange={(e: any) => {
                        formik.setFieldValue("startDate", e);
                      }}
                    />
                    {formik.errors.startDate ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.startDate}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <CommonPicker
                     form={formik.getFieldProps("endDate")}
                      heading={"End Date"}
                      onChange={(e: any) => {
                        formik.setFieldValue("endDate", e);
                      }}
                    />
                    {formik.errors.endDate ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.endDate}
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
