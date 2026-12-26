import http from "../http-common";

const getAll = () => http.get("/api/appointments/get-all");
const get = (id) => http.get(`/api/appointments/get-by-id/${id}`);
const create = (data) => http.post("/api/appointments/add", data);
const update = (data) => http.put("/api/appointments/update", data);
const remove = (id) => http.delete(`/api/appointments/delete/${id}`);
const getByStatus = (status) => http.get(`/api/appointments/status/${status}`);
const getByDoctor = (doctorId) => http.get(`/api/appointments/doctor/${doctorId}`);
const getByPatient = (patientId) => http.get(`/api/appointments/patient/${patientId}`);
const updateStatus = (id, status, cancelledBy) => http.patch(`/api/appointments/${id}/status?status=${status}${cancelledBy ? "&cancelledBy=" + cancelledBy : ""}`);

const AppointmentService = {
    getAll, get, create, update, remove,
    getByStatus, getByDoctor, getByPatient, updateStatus
};

export default AppointmentService;
