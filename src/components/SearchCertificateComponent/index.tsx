"use client";
import { useState, useEffect, useRef, Fragment } from "react";
import { Combobox, Transition } from "@headlessui/react";
import { axiosPrivate } from "@/helper/axiosPrivate";

const Index = ({ valueData, submit }: { valueData: any; submit: any }) => {
  const [value, setValue] = useState(valueData || null);
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchItems = async () => {
    try {
      if (query.length === 0) {
        setItems([]);
        return;
      }
      const result = await axiosPrivate.get("/admin/certificate-course-list", {
        params: {
          certificateName: query,
        },
      });
      setItems(result.data?.certificateCourses ?? []);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [query]);

  useEffect(() => {
    if (valueData) {
      setValue(valueData);
    }
  }, [valueData]);

  const expandSearch = () => {
    setIsExpanded(true);
  };

  const collapseSearch = () => {
    if (inputRef.current && inputRef.current.value === "") {
      setIsExpanded(false);
    }
  };

  return (
    <Combobox
      value={value}
      onChange={(selectedValue) => {
        submit(selectedValue);
        setValue(selectedValue);
      }}
    >
      <div className="mb-4.5 flex w-full flex-col gap-6 xl:flex-row">
        <div className="relative mx-auto flex w-full flex-row items-center justify-center">
          <Combobox.Input
            ref={inputRef}
            className="w-full rounded border-[1.5px] border-stroke bg-transparent px-5 py-3 text-black outline-none transition focus:border-primary active:border-primary dark:border-form-strokedark dark:bg-form-input dark:text-white dark:focus:border-primary"
            placeholder="Search Course"
            maxLength={50}
            displayValue={(person: any) => person?.certificateName || ""}
            onChange={(event) => {
              if (event.target.value.length === 0) {
                setQuery("");
                return;
              }
              setValue(null);
              setQuery(event.target.value);
            }}
            onFocus={expandSearch}
            onBlur={collapseSearch}
          />
        </div>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Combobox.Options className="w-100 absolute z-50 mt-1 max-h-60  rounded-md bg-white text-base shadow-lg sm:text-sm">
            {items.length === 0 && query !== "" ? (
              <div className="relative cursor-default select-none px-4 py-2 text-gray-700">
                Nothing found.
              </div>
            ) : (
              items.map((person: any) => (
                <Combobox.Option
                  key={person.certificateCourseId}
                  value={person}
                  className={({ active }) =>
                    `relative cursor-pointer select-none ${
                      active ? "bg-blue-600 text-white" : "text-gray-900"
                    }`
                  }
                >
                  {({ selected, active }) => (
                    <>
                     <div
                      className={`relative cursor-pointer py-4 pl-10 pr-4 ${
                        active ? "bg-gray-100 text-gray-900" : "text-gray-700"
                      }`}
                    >
                        {person.title}
                      </div>
                    </>
                  )}
                </Combobox.Option>
              ))
            )}
          </Combobox.Options>
        </Transition>
      </div>
    </Combobox>
  );
};

export default Index;
