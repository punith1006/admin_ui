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
import { addMenu, fetchMenu, updateMenu } from "@/service/menu.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Add = () => {
  const searchParams = useSearchParams();
const router=useRouter();
  const formik = useFormik({
    initialValues: {
      menuName: "",
      menuUrl: "",
      menuSequencePriority: "",
    },
    validationSchema: Yup.object({
      menuName: Yup.string().required("Required"),
      menuUrl: Yup.string().required("Required"),
      menuSequencePriority: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        if (searchParams.get("id")) {
          await updateMenu({
            menuId: Number(searchParams.get("id")),
            ...values,

            menuSequencePriority: parseInt(values.menuSequencePriority),
            isActive: active,
            isEnabled: enabled,
            isVisible: visible,
            "imageId": null,
          });
        } else {
          await addMenu({
            ...values,
            menuSequencePriority: parseInt(values.menuSequencePriority),
            isActive: active,
            isEnabled: enabled,
            isVisible: visible,
            "imageId": null,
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
      fetchMenu().then((result) => {
        const e = (result?.menu ?? []).find(
          (e: any) => e.menuId == parseInt(searchParams.get("id") ?? "0"),
        );

        setEnabled(e.isEnabled);
        setActive(e.isActive);
        setVisible(e.isVisible);
        formik.setValues({
          menuName: e.menuName,
          menuUrl: e.menuUrl,
          menuSequencePriority: e.menuSequencePriority.toString(),
        });
      });
    }
  }, []);
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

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
                      Name
                    </label>
                    <input
                      {...formik.getFieldProps("menuName")}
                      type="text"
                      placeholder="Enter your Menu Name"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.menuName ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.menuName}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Menu Url
                    </label>
                    <input
                      {...formik.getFieldProps("menuUrl")}
                      type="text"
                      placeholder="Enter your Menu URL"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors.menuUrl ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.menuUrl}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Menu Sequence Priority
                    </label>
                    <input
                      {...formik.getFieldProps("menuSequencePriority")}
                      type="number"
                      placeholder="Enter your Sequence Priority"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {formik.errors?.menuSequencePriority ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {formik.errors.menuSequencePriority}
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
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Visible
                    </label>
                    <Switch enabled={visible} setEnabled={setVisible} />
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
