import http from "../http-common";

const getAll = () => http.get("/api/patients/get-all");
const get = (id) => http.get(`/api/patients/get-by-id/${id}`);
const create = (data) => http.post("/api/patients/add", data);
const update = (data) => http.put("/api/patients/update", data);
const remove = (id) => http.delete(`/api/patients/delete/${id}`);
const getByGender = (gender) => http.get(`/api/patients/gender/${gender}`);
const getSorted = () => http.get("/api/patients/sorted");
const getByEmail = (email) => http.get(`/api/patients/by-email/${email}`);

const PatientService = { getAll, get, create, update, remove, getByGender, getSorted, getByEmail };

export default PatientService;
