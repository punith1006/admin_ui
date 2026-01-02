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
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import useTechnologyData from "@/hooks/technologyData";
import useCategoryData from "@/hooks/categoryData";
import usePartnerData from "@/hooks/partnerData";

const Add = () => {
  const { technologyData } = useTechnologyData();
  const { categoryData } = useCategoryData();
  const { partnerData } = usePartnerData();
  const searchParams = useSearchParams();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      courseCode: "",
      title: "",
      description: "",
      courseContentDetails: "",
      technology: "",
      category: "",
      partner: "",
      metaKeyword: "",
      metaDescription: "",
      seoSchema: "",
    },
    validationSchema: Yup.object({
      courseCode: Yup.string().required("Required"),
      title: Yup.string().required("Required"),
      description: Yup.string().required("Required"),
      courseContentDetails: Yup.string().required("Required"),
      technology: Yup.string().required("Required"),
      category: Yup.string().required("Required"),
      partner: Yup.string().required("Required"),
      metaKeyword: Yup.string().required("Required"),
      metaDescription: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateCourse({
            courseId: Number(searchParams.get("id")),
            courseCode: values.courseCode,
            title: values.title,
            description: values.description,
            courseContentDetails: values.courseContentDetails,
            metaKeyword: values.metaKeyword,
            metaDescription: values.metaDescription,
            seoSchema: values.seoSchema,
            categoryId: categoryData.find(
              (e: any) => e.categoryName == values.category,
            ).categoryId,
            technologyId: technologyData.find(
              (e: any) => e.technologyName == values.technology,
            ).technologyId,
            partnerId: partnerData.find(
              (e: any) => e.partnerName == values.partner,
            ).partnerId,
            imageId: null,
            audienceId: 1,
            isActive: enabled,
            broucherURL: "",
          });
          router.back();
        } else {
          const result = await addCourse({
            courseCode: values.courseCode,
            title: values.title,
            description: values.description,
            courseContentDetails: values.courseContentDetails,
            metaKeyword: values.metaKeyword,
            metaDescription: values.metaDescription,
            seoSchema: values.seoSchema,
            categoryId: categoryData.find(
              (e: any) => e.categoryName == values.category,
            ).categoryId,
            technologyId: technologyData.find(
              (e: any) => e.technologyName == values.technology,
            ).technologyId,
            partnerId: partnerData.find(
              (e: any) => e.partnerName == values.partner,
            ).partnerId,
            imageId: null,
            audienceId: 1,
            isActive: enabled,
            broucherURL: "",
          });
          console.log("add resul",result);
          router.push(`/courses/course/${result.courseId}`);
        }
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
      fetchCoursesById(parseInt(searchParams.get("id") ?? "0")).then((e) => {
        setEnabled(e.isActive);
        formik.setValues({
          courseCode: e.courseCode,
          title: e.title,
          description: e.description,
          courseContentDetails: e.courseContentDetails,
          metaKeyword: e.metaKeyword,
          metaDescription: e.metaDescription,
          seoSchema: e.seoSchema,
          technology: technologyData.find(
            (data: any) => data.technologyId == e.technologyId,
          ).technologyName,
          category: categoryData.find(
            (data: any) => data.categoryId == e.categoryId,
          ).categoryName,
          partner: partnerData.find(
            (data: any) => data.partnerId == e.partnerId,
          ).partnerName,
        });
      });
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
                      Course Code
                    </label>
                    <input
                      {...formik.getFieldProps("courseCode")}
                      type="text"
                      placeholder="Enter your Course Code"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.courseCode ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.courseCode}
                      </div>
                    ) : null}
                  </div>
                </div>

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
                      Course Content Details
                    </label>
                    <input
                      {...formik.getFieldProps("courseContentDetails")}
                      type="text"
                      placeholder="Enter your course content details"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.courseContentDetails ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.courseContentDetails}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Technology
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("technology")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                         <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {technologyData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.technologyName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.technologyName}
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
                    {formik.errors.technology ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.technology}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Category
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("category")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {categoryData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.categoryName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.categoryName}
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
                    {formik.errors?.category ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.category}
                      </div>
                    ) : null}
                  </div>
                </div>
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Partner
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("partner")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {partnerData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.partnerName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.partnerName}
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
                    {formik.errors?.partner ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.partner}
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
