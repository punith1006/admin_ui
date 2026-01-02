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
import {  addTrainingMode,fetchTrainingMode,updateTrainingMode} from "@/service/traning_mode.service";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Add = () => {
  const searchParams = useSearchParams();
const router=useRouter()
  const formik = useFormik({
    initialValues: {
      "trainingModeShortName": "",
      "trainingModeTitle": "",
      "trainingModeName": "",
      "trainingModeDescription": "",
      "trainingModeSequencePriority": "",
    },
    validationSchema: Yup.object({
      "trainingModeShortName": Yup.string().required("Required"),
      "trainingModeTitle": Yup.string().required("Required"),
      "trainingModeName": Yup.string().required("Required"),
      "trainingModeDescription":Yup.string().required("Required"),
      "trainingModeSequencePriority":Yup.string().required("Required"),
    
    
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateTrainingMode({
            trainingModeId: Number(searchParams.get("id")),
            ...values,

            trainingModeSequencePriority:Number(values.trainingModeSequencePriority)
          });
        } else {
          await addTrainingMode({
            ...values,
            trainingModeSequencePriority:Number(values.trainingModeSequencePriority)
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
      fetchTrainingMode().then((result:any) => {
        const e = (result?.menu ?? []).find(
          (e: any) => e.trainingModeId == parseInt(searchParams.get("id") ?? "0"),
        );

      setActive(e.isActive);
        formik.setValues({
          "trainingModeShortName": e.trainingModeShortName,
          "trainingModeTitle":e.trainingModeTitle,
          "trainingModeName": e.trainingModeName,
          "trainingModeDescription":e.trainingModeDescription,
          "trainingModeSequencePriority":e.trainingModeSequencePriority.toString(),
        
        });
      });
    }
  }, []);
 
  const [active, setActive] = useState(false);


  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Menu" : "Add Menu"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Training Mode ShortName
                    </label>
                    <input
                      {...formik.getFieldProps("trainingModeShortName")}
                      type="text"
                      placeholder="Enter your Training Mode Short Name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.trainingModeShortName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingModeShortName}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Training Mode Title
                    </label>
                    <input
                      {...formik.getFieldProps("trainingModeTitle")}
                      type="text"
                      placeholder="Enter your Training Mode Title"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.trainingModeTitle ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingModeTitle}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Training Mode Name
                    </label>
                    <input
                      {...formik.getFieldProps("trainingModeName")}
                      type="text"
                      placeholder="Enter your Training Mode Name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.trainingModeName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingModeName}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Training Mode Description
                    </label>
                    <input
                      {...formik.getFieldProps("trainingModeDescription")}
                      type="text"
                      placeholder="Enter your Training Mode Description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.trainingModeDescription? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingModeDescription}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                    Training Mode Sequence Priority
                    </label>
                    <input
                      {...formik.getFieldProps("trainingModeSequencePriority")}
                      type="number"
                      placeholder="Enter your Training Mode Description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.trainingModeSequencePriority? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingModeSequencePriority}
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
