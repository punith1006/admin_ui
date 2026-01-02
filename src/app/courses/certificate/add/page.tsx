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
  fetchCourseTraningMode,
  addCertificateCourse,
  fetchCertificateCourses,
  updateCertificateCourse,
  deleteCertificateCourse,
  fetchCertificateCoursesById,
} from "@/service/certificate.course.service";
import { usePathname, useSearchParams } from "next/navigation";
import useTechnologyData from "@/hooks/technologyData";
import useCategoryData from "@/hooks/categoryData";
import usePartnerData from "@/hooks/partnerData";
import { useRouter } from "next/navigation";

const Add = () => {
  const { technologyData } = useTechnologyData();
  const { categoryData } = useCategoryData();
  const { partnerData } = usePartnerData();
  const searchParams = useSearchParams();
const router=useRouter()
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",

      metaKeyword: "",
      metaDescription: "",
      seoSchema: ""
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
      description: Yup.string().required("Required"),

      metaKeyword: Yup.string().required("Required"),
      metaDescription: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateCertificateCourse({
            certificateCourseId: Number(searchParams.get("id")),
            certificateName: values.title,
            title: values.title,
            description: values.description,
            imageId: null,
            audienceId: 1,
            isActive: enabled,
            metaKeyword: values.metaKeyword,
            metaDescription: values.metaDescription,
            seoSchema: "",
            broucherURL: "",
          });
        } else {
          await addCertificateCourse({
            certificateName: values.title,
            title: values.title,
            description: values.description,
            imageId: null,
            audienceId: 1,
            isActive: enabled,
            metaKeyword: values.metaKeyword,
            metaDescription: values.metaDescription,
            seoSchema: "",
            broucherURL: "",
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
    if (
      searchParams.get("id") &&
      partnerData.length != 0 &&
      technologyData.length != 0 &&
      categoryData.length != 0
    ) {
      fetchCertificateCoursesById(parseInt(searchParams.get("id") ?? "0")).then(
        (e) => {
          setEnabled(e.isActive);
          formik.setValues({
            title: e.title,
            description: e.description,

            metaKeyword: e.metaKeyword,
            metaDescription: e.metaDescription,
            seoSchema:e.seoSchema
          });
        },
      );
    }
  }, [partnerData, technologyData, categoryData]);
  const [enabled, setEnabled] = useState(false);
  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Course" : "Add Course"}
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
                      placeholder="Enter your Course Title"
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
                      placeholder="Enter your Course Description"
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
                      Meta Keyword
                    </label>
                    <input
                      {...formik.getFieldProps("metaKeyword")}
                      type="text"
                      placeholder="Enter your course meta keyword"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors?.metaKeyword ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.metaKeyword}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Meta Description
                    </label>
                    <input
                      {...formik.getFieldProps("metaDescription")}
                      type="text"
                      placeholder="Enter your course meta description"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors?.metaDescription ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.metaDescription}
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
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      SEO Schema
                    </label>
                    <input
                      {...formik.getFieldProps("seoSchema")}
                      type="text"
                      placeholder="Enter SEO Schema"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors?.seoSchema ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.seoSchema}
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
