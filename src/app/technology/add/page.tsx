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
import {  addTechnology,fetchTechnology,updateTechnology } from "@/service/technology.service";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Add = () => {
  const searchParams = useSearchParams();
const router=useRouter()
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
   
      technologySequencePriority: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
     
      technologySequencePriority: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateTechnology({
            technologyId: Number(searchParams.get("id")),

            technologyName: values.title,
            technologyDescription: values.description,
         
            technologySequencePriority: parseInt(values.technologySequencePriority),
            isActive: active,
            isEnabled: enabled,
          });
        } else {
          await addTechnology({
            technologyName: values.title,
            technologyDescription: values.description,
          
            technologySequencePriority: parseInt(values.technologySequencePriority),
            isActive: active,
            isEnabled: enabled,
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
      fetchTechnology().then((result) => {
const e=result.find((e:any)=>e.technologyId==parseInt(searchParams.get("id") ?? "0"));

        setEnabled(e.isEnabled);
        setActive(e.isActive);
        formik.setValues({
          title: e.technologyName,
          description: e.technologyDescription,
         
          technologySequencePriority: (e.technologySequencePriority??0).toString(),
        });
      });
    }
  }, []);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Technology" : "Add Technology"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Title
                    </label>
                    <input
                      {...formik.getFieldProps("title")}
                      type="text"
                      placeholder="Enter your Partner Title"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.title ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.title}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Description
                    </label>
                    <input
                      {...formik.getFieldProps("description")}
                      type="text"
                      placeholder="Enter your Partner Description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.description ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.description}
                      </div>
                    ) : null}
                  </div>
                </div>

             

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                     Technology Sequence Priority
                    </label>
                    <input
                      {...formik.getFieldProps("technologySequencePriority")}
                      type="number"
                      placeholder="Enter your Sequence Priority"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors?.technologySequencePriority ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.technologySequencePriority}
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
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Enable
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
