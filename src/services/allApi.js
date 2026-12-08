import apiService from "../api/apiService";

export const createRepairPaymentApi = async (repairId) => {
  return await apiService(
    "POST",
    `/customer/repair/${repairId}/pay`
  );
};

export const confirmCheckoutSessionApi = async (sessionId) => {
  return await apiService(
    "POST",
    "/customer/payment/confirm",
    { sessionId }
  );
};

export const userSignInApi = async (data) => {
  return await apiService("POST", "/signin", data);
};

export const googleSignInApi = async (idToken) => {
  return await apiService("POST", "/google-signin", { idToken });
};

export const userSignUpApi = async (data) => {
  return await apiService("POST", "/signup", data);
};

// Password reset
export const requestPasswordResetApi = async (email) => {
  return await apiService("POST", "/forgot-password", { email });
};

export const resetPasswordApi = async (token, password) => {
  return await apiService(
    "PATCH",
    `/reset-password/${token}`,
    { password }
  );
};

// Profile
export const getMyProfileApi = async () => {
  return await apiService("GET", "/profile");
};

export const updateMyProfileApi = async (data) => {
  return await apiService("PATCH", "/profile", data);
};

export const changeMyPasswordApi = async (data) => {
  return await apiService("PATCH", "/profile/password", data);
};

// Customer repairs
export const getMyRepairsApi = async () => {
  return await apiService("GET", "/my-repairs");
};

export const getRepairDetailsApi = async (repairId) => {
  return await apiService("GET", `/customer/repair/${repairId}`);
};

export const approveRepairEstimateApi = async (repairId) => {
  return await apiService(
    "PATCH",
    `/customer/repair/${repairId}/approve-estimate`
  );
};

export const createRepairRequestApi = async (data) => {
  return await apiService("POST", "/repair-request", data);
};

// Center-admin and staff walk-in intake
export const createWalkInRepairApi = async (data) => {
  return await apiService("POST", "/repair-intake/walk-in", data);
};

// Staff
export const getAssignedRepairsApi = async () => {
  return await apiService("GET", "/staff/assigned-repairs");
};

export const submitRepairDiagnosisApi = async (repairId, diagnosisReport) => {
  return await apiService(
    "PATCH",
    `/staff/repair/${repairId}/diagnosis`,
    { diagnosisReport }
  );
};

export const updateRepairStatusApi = async (repairId, status) => {
  return await apiService(
    "PATCH",
    `/staff/repair/${repairId}/status`,
    { status }
  );
};

// Centre-admin staff and repairs
export const addCentreStaffApi = async (data) => {
  return await apiService("POST", "/centre-admin/staff", data);
};

export const getCentreStaffApi = async () => {
  return await apiService("GET", "/centre-admin/staff");
};

export const getCentreRepairRequestsApi = async () => {
  return await apiService("GET", "/centre-admin/repair-requests");
};

export const assignRepairToStaffApi = async (repairId, staffId) => {
  return await apiService(
    "PATCH",
    `/centre-admin/repair/${repairId}/assign`,
    { staffId }
  );
};

export const setRepairEstimateApi = async (
  repairId,
  estimateItems,
  discountAmount,
  diagnosisReport
) => {
  return await apiService(
    "PATCH",
    `/centre-admin/repair/${repairId}/estimate`,
    { estimateItems, discountAmount, diagnosisReport }
  );
};

// Centre-admin services
export const addCentreServiceApi = async (data) => {
  return await apiService("POST", "/centre-admin/services", data);
};

export const getCentreServicesApi = async () => {
  return await apiService("GET", "/centre-admin/services");
};

export const getActiveServicesApi = async () => {
  return await apiService("GET", "/services");
};

export const getActiveCentresApi = async () => {
  return await apiService("GET", "/centres");
};

// Contact Us
export const createContactMessageApi = async (data) => {
  return await apiService("POST", "/contact", data);
};

export const getContactMessagesApi = async () => {
  return await apiService("GET", "/super-admin/contact-messages");
};

export const updateContactMessageStatusApi = async (messageId, status) => {
  return await apiService(
    "PATCH",
    `/super-admin/contact-messages/${messageId}/status`,
    { status }
  );
};

// Super-admin center and user management
export const addCentreApi = async (data) => {
  return await apiService("POST", "/super-admin/centres", data);
};

export const getCentresApi = async () => {
  return await apiService("GET", "/super-admin/centres");
};

export const getPlatformUsersApi = async () => {
  return await apiService("GET", "/super-admin/users");
};

export const createCentreAdminApi = async (centreId, data) => {
  return await apiService(
    "POST",
    `/super-admin/centres/${centreId}/admin`,
    data
  );
};