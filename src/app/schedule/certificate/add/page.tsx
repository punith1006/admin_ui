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
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import useTechnologyData from "@/hooks/technologyData";
import useCategoryData from "@/hooks/categoryData";
import usePartnerData from "@/hooks/partnerData";
import {
  addCourseSchedule,
  fetchCourseSchedulesBySheduleId,
  updateCourseSchedule,
} from "@/service/course.schedule.service";
import useTrainingLanguageData from "@/hooks/trainingLanguageData";
import useTrainingModeData from "@/hooks/trainingModeData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useInstructorData from "@/hooks/instructorData";
import CommonPicker from "@/components/common/commonPicker";
import CommonPickerOne from "@/components/common/commonPickerone";
import CourseSearchComponent from "@/components/SearchCertificateComponent";
import { fetchCertificateCoursesById } from "@/service/certificate.course.service";
import {fetchCertificateCourseSchedulesById, fetchCertificateCourseSchedules,updateCertificateCourseSchedule,addCertificateCourseSchedule } from "@/service/certificate-course.schedule.service";

const Add = () => {
  const { trainingModeData } = useTrainingModeData();
  const { trainingLanguageData } = useTrainingLanguageData();
  const { trainingLocationData } = useTrainingLocationData();
  const { instructorData } = useInstructorData();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      certificateCourseId: "",
      trainingMode: "",
      scheduleName: "",
      startDate: "",
      endDate: "",
      trainingLocation: "",
      trainingLanguage: "",
      courseScheduleType: "",
      instructor: "",
    },
    validationSchema: Yup.object({
      certificateCourseId: Yup.string().required("Required"),
      trainingMode: Yup.string().required("Required"),
      scheduleName: Yup.string().required("Required"),
      startDate: Yup.string().required("Required"),
      endDate: Yup.string().required("Required"),

      courseScheduleType: Yup.string().required("Required"),
      instructor: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        console.log("values");
        console.log({
          certificateCourseId: Number(values.certificateCourseId),

          trainingModeId: trainingModeData.find(
            (e: any) => e.trainingModeTitle == values.trainingMode,
          ).trainingModeId,
          scheduleName: values.scheduleName,
          startDate: values.startDate,
          endDate: values.endDate,
          trainingLocationId:
            trainingLocationData.length == 1
              ? trainingLocationData[0].trainingLocationId
              : trainingLocationData.find(
                  (e: any) => e.locationName == values.trainingLocation,
                ).trainingLocationId,
          trainingLanguageId:
            trainingLanguageData.length == 1
              ? trainingLanguageData[0].trainingLanguageId
              : trainingLanguageData.find(
                  (e: any) => e.languageName == values.trainingLanguage,
                ).trainingLanguageId,
          courseScheduleType: values.courseScheduleType,
          instructorId: instructorData.find(
            (e: any) => e.firstName == values.instructor,
          ).instructorId,
          isActive: enabled,
        });

        if (searchParams.get("id")) {
          await updateCertificateCourseSchedule({
            certificateCourseScheduleId: Number(searchParams.get("id")),
            certificateCourseId: Number(values.certificateCourseId),

            trainingModeId: trainingModeData.find(
              (e: any) => e.trainingModeTitle == values.trainingMode,
            ).trainingModeId,
            scheduleName: values.scheduleName,
            startDate: values.startDate,
            endDate: values.endDate,
            trainingLocationId:
              trainingLocationData.length == 1
                ? trainingLocationData[0].trainingLocationId
                : trainingLocationData.find(
                    (e: any) => e.locationName == values.trainingLocation,
                  ).trainingLocationId,
            trainingLanguageId:
              trainingLanguageData.length == 1
                ? trainingLanguageData[0].trainingLanguageId
                : trainingLanguageData.find(
                    (e: any) => e.languageName == values.trainingLanguage,
                  ).trainingLanguageId,
            courseScheduleType: values.courseScheduleType,
            instructorId: instructorData.find(
              (e: any) => e.firstName == values.instructor,
            ).instructorId,
            isActive: enabled,
          });
        } else {
          await addCertificateCourseSchedule({
            certificateCourseId: Number(values.certificateCourseId),

            trainingModeId: trainingModeData.find(
              (e: any) => e.trainingModeTitle == values.trainingMode,
            ).trainingModeId,
            scheduleName: values.scheduleName,
            startDate: values.startDate,
            endDate: values.endDate,
            trainingLocationId:
              trainingLocationData.length == 1
                ? trainingLocationData[0].trainingLocationId
                : trainingLocationData.find(
                    (e: any) => e.locationName == values.trainingLocation,
                  ).trainingLocationId,
            trainingLanguageId:
              trainingLanguageData.length == 1
                ? trainingLanguageData[0].trainingLanguageId
                : trainingLanguageData.find(
                    (e: any) => e.languageName == values.trainingLanguage,
                  ).trainingLanguageId,
            courseScheduleType: values.courseScheduleType,
            instructorId: instructorData.find(
              (e: any) => e.firstName == values.instructor,
            ).instructorId,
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
  const [value, setValue] = useState(null);
  useEffect(() => {
    if (
      searchParams.get("id") &&
      trainingModeData.length != 0 &&
      trainingLanguageData.length != 0 &&
      trainingLocationData.length != 0 &&
      instructorData.length != 0
    ) {
      fetchCertificateCourseSchedulesById(
        parseInt(searchParams.get("id") ?? "0"),
      ).then((e) => {
        fetchCertificateCoursesById(e.certificateCourseId).then((e) => {
          setValue(e);
        });
        setEnabled(e.isActive);
        formik.setValues({
          certificateCourseId: e.certificateCourseId.toString(),
          trainingMode: trainingModeData.find(
            (data: any) => data.trainingModeId == e.trainingModeId,
          ).trainingModeTitle,
          scheduleName: e.scheduleName,
          startDate: e.startDate.toString(),
          endDate: e.endDate.toString(),
          trainingLocation: trainingLocationData.find(
            (data: any) => data.trainingLocationId == e.trainingLocationId,
          ).locationName,
          trainingLanguage: trainingLanguageData.find(
            (data: any) => data.trainingLanguageId == e.trainingLanguageId,
          ).languageName,
          courseScheduleType: e.courseScheduleType,
          instructor: instructorData.find(
            (data: any) => data.instructorId == e.instructorId,
          ).firstName,
        });
      });
    }
  }, [
    trainingModeData,
    trainingLanguageData,
    trainingLocationData,
    instructorData,
  ]);
  const [enabled, setEnabled] = useState(false);
  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={
          searchParams.get("id")
            ? "Edit Course Schedule"
            : "Add Course Schedule"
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
                    Certificate Course Name
                    </label>
                    <CourseSearchComponent
                      valueData={value}
                      submit={(e: any) => {
                        formik.setFieldValue(
                          "certificateCourseId",
                          e ? e.certificateCourseId.toString() : "",
                        );
                      }}
                    />
                    {formik.errors.certificateCourseId ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.certificateCourseId}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Schedule Name
                    </label>
                    <input
                      {...formik.getFieldProps("scheduleName")}
                      type="text"
                      placeholder="Enter your schedule name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.scheduleName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.scheduleName}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Traning Mode
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("trainingMode")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {trainingModeData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.trainingModeTitle}
                            className="text-body dark:text-bodydark"
                          >
                            {e.trainingModeTitle}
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
                    {formik.errors?.trainingMode ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingMode}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <CommonPickerOne
                     form={formik.getFieldProps("startDate")}
                      key={1}
                      heading={"Start Date"}
                      onChange={(e: any) => {
                        console.log("start date", e);
                        formik.setFieldValue("startDate", e);
                      }}
                    />
                    {formik.errors?.startDate ? (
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
                      key={2}
                      heading={"End Date"}
                      onChange={(e: any) => {
                        console.log("end date", e);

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
                      Training Location
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("trainingLocation")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {trainingLocationData.map((e: any, index: any) => (
                          <option
                            key={e.locationName}
                            value={e.locationName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.locationName}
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
                    {formik.errors?.trainingLocation ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingLocation}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Training Language
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("trainingLanguage")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {trainingLanguageData.map((e: any, index: any) => (
                          <option
                            key={e.languageName}
                            value={e.languageName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.languageName}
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
                    {formik.errors?.trainingLanguage ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.trainingLanguage}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Course Schedule Type
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("courseScheduleType")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {[
                          "Regular",
                          "WeekDays",
                          "WeekEnd",
                          "Fortnight",
                          "Month",
                          "Custom",
                        ].map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e}
                            className="text-body dark:text-bodydark"
                          >
                            {e}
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
                    {formik.errors?.courseScheduleType ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.courseScheduleType}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Instructor
                    </label>

                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...formik.getFieldProps("instructor")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option value="" disabled className="text-body dark:text-bodydark">
            Select
          </option>
                        {instructorData.map((e: any, index: any) => (
                          <option
                            key={index}
                            value={e.firstName}
                            className="text-body dark:text-bodydark"
                          >
                            {e.firstName}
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
                    {formik.errors?.instructor ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.instructor}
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
