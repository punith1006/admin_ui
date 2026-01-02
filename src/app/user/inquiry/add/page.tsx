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
updateUserInquiry
} from "@/service/user.inquiry.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Add = () => {
  const searchParams = useSearchParams();
const router=useRouter()
  const formik = useFormik({
    initialValues: {
      status: "",
      response:""
    
    },
    validationSchema: Yup.object({
      status: Yup.string().required("Required"),
      response: Yup.string().required("Required"),
    
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateUserInquiry({
            inquiryId: Number(searchParams.get("id")),

        ...values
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
      formik.setValues({
      status:searchParams.get("status")??"",
      response:searchParams.get("response")??""
      
      });
    }
  }, []);
  

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Inquiry" : "Add Partner"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
              <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Response
                    </label>
                    <input
                      {...formik.getFieldProps("response")}
                      type="text"
                      placeholder="Enter your response"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.response ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.response}
                      </div>
                    ) : null}
                  </div>
                </div>
              <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Status
                    </label>
                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("status")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        <option
                          value="Pending"
                          className="text-body dark:text-bodydark"
                        >
                         Pending
                        </option>
                        <option
                          value="InProgress"
                          className="text-body dark:text-bodydark"
                        >
                       InProgress
                        </option>
                        <option
                          value="Resolved"
                          className="text-body dark:text-bodydark"
                        >
                        Resolved
                        </option>
                        <option
                          value="Closed"
                          className="text-body dark:text-bodydark"
                        >
                       Closed
                        </option>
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
                    {formik.errors.status ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.status}
                      </div>
                    ) : null}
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
