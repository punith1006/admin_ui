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
  addGeneral,fetchGeneral,updateGeneral
} from "@/service/general.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Add = () => {
  const searchParams = useSearchParams();
const router=useRouter();
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
      shortdescription: "",
      partnerUrl: "",
    
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
      shortdescription: Yup.string().required("Required"),
      partnerUrl: Yup.string().required("Required"),
   
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateGeneral({
            generalId:Number(searchParams.get("id")),
            "contentTitle":values.title,
            "shortDescription":values.shortdescription,
            "description":values.description,
            "content": null,
            "imageId": null,
            "documentURL": values.partnerUrl,
            "isActive": active
          
          });
        } else {
          await addGeneral({
            "contentTitle":values.title,
            "shortDescription":values.shortdescription,
            "description":values.description,
            "content": null,
            "imageId": null,
            "documentURL": values.partnerUrl,
            "isActive": active
          });
        }
        router.back();
      } catch (error: any) {
      
      }

      //
    },
  });
  useEffect(() => {
    if (searchParams.get("id")) {
      fetchGeneral().then((result) => {
        const e=(result?.cmsGenerals??[]).find((e:any)=>e.generalId==parseInt(searchParams.get("id") ?? "0"));
        setActive(e.isActive);
        formik.setValues({
          title: e.contentTitle,
          description: e.description,
          shortdescription:e.shortDescription,
          partnerUrl:e.documentURL,
        
        });
      });
    }
  }, []);
  
  const [active, setActive] = useState(false);

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit General" : "Add General"}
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
                      placeholder="Enter your  Title"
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
                     Short Description
                    </label>
                    <input
                      {...formik.getFieldProps("shortdescription")}
                      type="text"
                      placeholder="Enter your Short Description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.shortdescription ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.shortdescription}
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
                      placeholder="Enter your Description"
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
                     Url
                    </label>
                    <input
                      {...formik.getFieldProps("partnerUrl")}
                      type="text"
                      placeholder="Enter your document URL"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.partnerUrl ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.partnerUrl}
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
