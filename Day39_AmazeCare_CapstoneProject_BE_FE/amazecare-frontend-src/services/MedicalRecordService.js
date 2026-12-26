import http from "../http-common";

const create = (data) => http.post("/api/medical-records/add", data);
const update = (data) => http.put("/api/medical-records/update", data);
const get = (id) => http.get(`/api/medical-records/get-by-id/${id}`);
const getByAppointment = (appointmentId) => http.get(`/api/medical-records/appointment/${appointmentId}`);
const getAll = () => http.get("/api/medical-records/get-all");

const MedicalRecordService = { create, update, get, getByAppointment, getAll };

export default MedicalRecordService;
