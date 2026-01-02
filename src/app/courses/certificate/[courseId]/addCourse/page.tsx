"use client";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";

import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Switch from "@/components/common/Switch";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import { useState, useEffect, useRef } from "react";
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
  fetchSingleCertificateCoursesById,
  addCourseIntoCertificate,
  updateCourseIntoCertificate,
} from "@/service/certificate.course.service";
import useTrainingModeData from "@/hooks/trainingModeData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useInstructorData from "@/hooks/instructorData";
import CommonPicker from "@/components/common/commonPicker";
import { Dialog, Transition, Combobox } from "@headlessui/react";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { axiosPrivate } from "@/helper/axiosPrivate";
import CourseSearchComponent from "@/components/SearchCourseComponent";
const Add = () => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [courseId, setCourseId] = useState(null);
  const [value, setValue] = useState(null);
  const formik = useFormik({
    initialValues: {
      title: "",
    },
    validationSchema: Yup.object({
      title: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateCourseIntoCertificate([
            {
              certificateCourseItemId:Number(searchParams.get("id")),
              certificateCourseId:
                Number(pathname.split("/")[pathname.split("/").length - 2]),

              courseId: courseId,
            },
          ]);
        } else {
          await addCourseIntoCertificate([
            {
              certificateCourseId:
                Number(pathname.split("/")[pathname.split("/").length - 2]),

              courseId: courseId,
            },
          ]);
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
      fetchSingleCertificateCoursesById(
        parseInt(searchParams.get("id") ?? "0"),
      ).then((e) => {
        console.log("what is the certificate course update",e);
        setCourseId(e.Course.courseId);
        setValue(e.Course.title);
        formik.setValues({
          title: e.Course.title,
        });
      });
    }
  }, []);
  const [enabled, setEnabled] = useState(false);
  const [query, setQuery] = useState("");
  const [show, setShow] = useState(false);
  const [items, setItems] = useState([]);

  const fetch = async () => {
    try {
      if (query.length == 0) {
        return setItems([]);
      }
      const result = await axiosPrivate.get("/lms/search", {
        params: {
          searchTerm: query,
        },
      });

      setItems(result.data.courses);
    } catch (error) {}
  };

  useEffect(() => {
    fetch();
  }, [query]);
  const [isExpanded, setIsExpanded] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const expandSearch = () => {
    setIsExpanded(true);
  };

  const collapseSearch = () => {
    if (inputRef.current && inputRef.current.value === "") {
      setIsExpanded(false);
    }
  };
  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit Courses" : "Add Courses"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={formik.handleSubmit}>
              <div className="p-6.5">
              <CourseSearchComponent valueData={value} submit={(e:any)=>{
                      formik.setFieldValue("title",e?e.title.toString():"");
                      if(e){
                        setCourseId(e.courseId);
                      }
                    }}/>
                {formik.errors.title ? (
                  <div className="ml-2 mt-2 text-sm text-red">
                    {formik.errors.title}
                  </div>
                ) : null}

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
