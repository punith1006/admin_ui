"use client";
import React, { useState, ReactNode, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import useTechnologyData from "@/hooks/technologyData";
import useCategoryData from "@/hooks/categoryData";
import usePartnerData from "@/hooks/partnerData";
import useTrainingLanguageData from "@/hooks/trainingLanguageData";
import useTrainingLocationData from "@/hooks/trainingLocationData";
import useTrainingModeData from "@/hooks/trainingModeData";
import useInstructorData from "@/hooks/instructorData";
import useofferData from "@/hooks/offerData";
import { commonBasepath } from "@/helper/constants";
import { useRouter } from "next/navigation";
import AnalyticsChatWidget from "@/components/AnalyticsAgent/AnalyticsChatWidget";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { technologyData } = useTechnologyData();
  const { categoryData } = useCategoryData();
  const { partnerData } = usePartnerData();
  const { trainingModeData } = useTrainingModeData();
  const { trainingLanguageData } = useTrainingLanguageData();
  const { trainingLocationData } = useTrainingLocationData();
  const { instructorData } = useInstructorData();
  const { offerData } = useofferData();
  const router = useRouter();
  useEffect(() => {

    if (localStorage.getItem("session") == null) {
      router.push(`/auth/signin`);

    }
  }, [])
  const [sidebarOpen, setSidebarOpen] = useState(false);
  return (
    <>
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div className="flex h-screen overflow-hidden">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden">
          {/* <!-- ===== Header Start ===== --> */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
              {children}
            </div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
      {/* <!-- ===== Page Wrapper End ===== --> */}

      {/* Analytics Chat Widget */}
      <AnalyticsChatWidget />
    </>
  );
}
