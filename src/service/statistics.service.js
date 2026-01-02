import { axiosPrivate } from "@/helper/axiosPrivate";

// Centralized error handler
const handleApiError = (error) => {
  console.error('API call failed:', error);
  throw new Error(error.response?.data?.message || 'An unknown error occurred');
};

// Fetch with retry logic
const fetchWithRetry = async (fetchFunction, retries = 3, delay = 1000) => {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`Attempt ${attempt}: Fetching data...`);
      const response = await fetchFunction();
      console.log(`Attempt ${attempt}: Data fetched successfully.`, response.data);
      return response;
    } catch (error) {
      console.warn(`Attempt ${attempt} failed. Retrying in ${delay * attempt}ms...`, error);
      if (attempt < retries) {
        await new Promise(res => setTimeout(res, delay * attempt));
      } else {
        handleApiError(error);
      }
    }
  }
};

// Fetch course category statistics
const fetchCourseCategoryStatistics = async () => {
  return fetchWithRetry(() => axiosPrivate.get("/admin/course-category-statistics"));
};

// Fetch enrollment trend statistics
const fetchCourseEnrollmentStatistics = async () => {
  return fetchWithRetry(() => axiosPrivate.get("/admin/course-enrollment-statistics"));
};

// Fetch upcoming course schedules
const fetchUpcomingCourseSchedules = async () => {
  return fetchWithRetry(() => axiosPrivate.get('/admin/upcoming-course-schedules'));
};

// Fetch upcoming certificate course schedules
const fetchUpcomingCertificateCourseSchedules = async () => {
  return fetchWithRetry(() => axiosPrivate.get('/admin/upcoming-certificate-course-schedules'));
};

// Fetch upcoming custom course schedules
const fetchUpcomingCustomCourseSchedules = async () => {
  return fetchWithRetry(() => axiosPrivate.get('/admin/upcoming-custom-course-schedules'));
};

// Fetch upcoming webinar schedules
const fetchUpcomingWebinars = async () => {
  return fetchWithRetry(() => axiosPrivate.get('/admin/upcoming-webinar-schedules'));
};

// Fetch active partners
const fetchActivePartner = async () => {
  return fetchWithRetry(() => axiosPrivate.get('/admin/partner-active'));
};

export {
  fetchCourseCategoryStatistics,
  fetchCourseEnrollmentStatistics,
  fetchUpcomingCourseSchedules,
  fetchUpcomingCertificateCourseSchedules,
  fetchUpcomingCustomCourseSchedules,
  fetchUpcomingWebinars,
  fetchActivePartner
};

