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
  addUser,
  fetchUser,
  updateUser,
  resetPassword,
  changeUserRole,
  activateUser,
} from "@/service/user.service";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import CommonPicker from "@/components/common/commonPicker";

const Add = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      mobile: "",
      phoneNo: "",
      addressLine1: "",
      addressLine2: "",
      pincode: "",
      state: "",
      country: "",
      userSummary: "",
      email: "",
    },

    validationSchema: Yup.object({
      email: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        await updateUser({
          userId: Number(searchParams.get("id")),
          userProfileData:{
            ...values,
          }
        });
        router.back();
      } catch (error: any) {
        // toast.error(error?.message ?? "Something went wrong");
      }

      //
    },
  });

  const addFormik = useFormik({
    initialValues: {
      email: "",
      password: "",
      phoneNo: "",
    },

    validationSchema: Yup.object({
      email: Yup.string().required("Required"),
      password: Yup.string().required("Required"),
      phoneNo: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        await addUser({
          ...values,
          roleId: 1,
        });
        router.back();
      } catch (error: any) {
        // toast.error(error?.message ?? "Something went wrong");
      }

      //
    },
  });

  const passowrdFormik = useFormik({
    initialValues: {
      password: "",
    },
    validationSchema: Yup.object({
      password: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        await resetPassword({
          ...values,
          userId: Number(searchParams.get("id")),
        });
        router.back();
      } catch (error: any) {
        // toast.error(error?.message ?? "Something went wrong");
      }

      //
    },
  });

  const roleFormik = useFormik({
    initialValues: {
      role: "",
    },
    validationSchema: Yup.object({
      role: Yup.string().required("Required"),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        console.log("what is the role", values.role);

        await changeUserRole({
          roleId: Number(values.role),
          userId: Number(searchParams.get("id")),
        });
        router.back();
      } catch (error: any) {
        // toast.error(error?.message ?? "Something went wrong");
      }

      //
    },
  });

  useEffect(() => {
    if (searchParams.get("id")) {
      fetchUser().then((result: any) => {
        const e = (result?.users ?? []).find(
          (e: any) => e.userId == parseInt(searchParams.get("id") ?? "0"),
        );
        roleFormik.setValues({
          role: e.roleId.toString(),
        });
        setActive(e.isActive);

        formik.setValues({
          firstName: e.firstName ?? "",
          lastName: e.lastName ?? "",
          dateOfBirth: e.dateOfBirth ?? "",
          mobile: e.mobile ?? "",
          phoneNo: e.phoneNo ?? "",
          addressLine1: e.addressLine1 ?? "",
          addressLine2: e.addressLine2 ?? "",
          pincode: e.pincode ?? "",
          state: e.state ?? "",
          country: e.country ?? "",
          userSummary: e.userSummary ?? "",
          email: e.email ?? "",
        });
      });
    }
  }, []);


  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active.toString().length != 0) {
      activateUser({
        userId: Number(searchParams.get("id")),
        isActive: active,
      });
      console.log(searchParams.get("id"))
    }
  }, [active]);

  return (
    <DefaultLayout>
      <Breadcrumb
        pageName={searchParams.get("id") ? "Edit User" : "Add User"}
      />

      <div className="grid grid-cols-1 gap-9 sm:grid-cols-2">
        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            {searchParams.get("id") ? (
              <form onSubmit={formik.handleSubmit}>
                <div className="p-6.5">
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        FirstName
                      </label>
                      <input
                        {...formik.getFieldProps("firstName")}
                        type="text"
                        placeholder="Enter your first name"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.firstName ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.firstName}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        LastName
                      </label>
                      <input
                        {...formik.getFieldProps("lastName")}
                        type="text"
                        placeholder="Enter your last name"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.lastName ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.lastName}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <CommonPicker
                        form={formik.getFieldProps("dateOfBirth")}
                        key={1}
                        heading={"dateOfBirth"}
                        onChange={(e: any) => {
                          console.log("start date", e);
                          formik.setFieldValue("dateOfBirth", e);
                        }}
                      />
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Mobile
                      </label>
                      <input
                        {...formik.getFieldProps("mobile")}
                        type="text"
                        placeholder="Enter your mobile number"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.mobile ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.mobile}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Phone
                      </label>
                      <input
                        {...formik.getFieldProps("phoneNo")}
                        type="text"
                        placeholder="Enter your phone number"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.phoneNo ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.phoneNo}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Address Line 1
                      </label>
                      <input
                        {...formik.getFieldProps("addressLine1")}
                        type="text"
                        placeholder="Enter your address line 1"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.addressLine1 ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.addressLine1}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Address Line 2
                      </label>
                      <input
                        {...formik.getFieldProps("addressLine2")}
                        type="text"
                        placeholder="Enter your address line 2"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.addressLine2 ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.addressLine2}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Pincode
                      </label>
                      <input
                        {...formik.getFieldProps("pincode")}
                        type="text"
                        placeholder="Enter your pincode"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.pincode ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.pincode}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        State
                      </label>
                      <input
                        {...formik.getFieldProps("state")}
                        type="text"
                        placeholder="Enter your state"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.state ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.state}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Country
                      </label>
                      <input
                        {...formik.getFieldProps("country")}
                        type="text"
                        placeholder="Enter your country"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.country ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.country}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        User Summary
                      </label>
                      <input
                        {...formik.getFieldProps("userSummary")}
                        type="text"
                        placeholder="Enter user summary"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.userSummary ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.userSummary}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Email
                      </label>
                      <input
                        {...formik.getFieldProps("email")}
                        type="text"
                        placeholder="Enter your email"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.email ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.email}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <button className="flex w-full justify-center rounded bg-primary p-3 font-medium text-gray hover:bg-opacity-90">
                    Submit
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={addFormik.handleSubmit}>
                <div className="p-6.5">
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Email
                      </label>
                      <input
                        {...addFormik.getFieldProps("email")}
                        type="email"
                        placeholder="Enter your Email"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {addFormik.errors.email ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {addFormik.errors.email}
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        Password
                      </label>
                      <input
                        {...addFormik.getFieldProps("password")}
                        type="password"
                        placeholder="Enter your password"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {addFormik.errors.password ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {addFormik.errors.password}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                    <div className="w-full">
                      <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                        PhoneNo
                      </label>
                      <input
                        {...addFormik.getFieldProps("phoneNo")}
                        type="text"
                        placeholder="Enter your phone number"
                        className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                      />
                      {formik.errors.phoneNo ? (
                        <div className="ml-2 mt-2 text-sm text-red">
                          {formik.errors.phoneNo}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <button className="flex w-full justify-center rounded bg-primary p-3 font-medium text-gray hover:bg-opacity-90">
                    Submit
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-9">
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={passowrdFormik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Update Password
                    </label>
                    <input
                      {...passowrdFormik.getFieldProps("password")}
                      type="password"
                      placeholder="Enter your password"
                      className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
                    />
                    {passowrdFormik.errors.password ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {passowrdFormik.errors.password}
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
          <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
            <div className="w-full">
              <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                Active
              </label>
              <Switch enabled={active} setEnabled={setActive} />
            </div>
          </div>
          <div className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
            <form onSubmit={roleFormik.handleSubmit}>
              <div className="p-6.5">
                <div className="mb-4.5 flex flex-col gap-6 xl:flex-row">
                  <div className="w-full">
                    <label className="mb-3 block text-sm font-medium text-black dark:text-white">
                      Update Role
                    </label>
                    <div className="relative z-20 bg-white dark:bg-form-input">
                      <select
                        {...roleFormik.getFieldProps("role")}
                        className={`relative z-20 w-full appearance-none rounded border border-stroke bg-transparent px-5 py-3 outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input ${
                          false ? "text-black dark:text-white" : ""
                        }`}
                      >
                        <option
                          value=""
                          disabled
                          className="text-body dark:text-bodydark"
                        >
                          Select
                        </option>
                        <option
                          value="1"
                          className="text-body dark:text-bodydark"
                        >
                          User
                        </option>
                        <option
                          value="2"
                          className="text-body dark:text-bodydark"
                        >
                          Student
                        </option>
                        <option
                          value="3"
                          className="text-body dark:text-bodydark"
                        >
                          Instructor
                        </option>
                        <option
                          value="4"
                          className="text-body dark:text-bodydark"
                        >
                          SuperUser
                        </option>
                        <option
                          value="5"
                          className="text-body dark:text-bodydark"
                        >
                          Admin
                        </option>
                        <option
                          value="6"
                          className="text-body dark:text-bodydark"
                        >
                          SuperAdmin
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
                    {roleFormik.errors.role ? (
                      <div className="ml-2 mt-2 text-sm text-red">
                        {roleFormik.errors.role}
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
