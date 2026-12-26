import http from "../http-common";

const getAll = () => http.get("/api/doctors/get-all");
const get = (id) => http.get(`/api/doctors/get-by-id/${id}`);
const create = (data) => http.post("/api/doctors/add", data);
const update = (data) => http.put("/api/doctors/update", data);
const remove = (id) => http.delete(`/api/doctors/delete/${id}`);
const getBySpecialty = (specialty) => http.get(`/api/doctors/specialty/${specialty}`);
const getByName = (name) => http.get(`/api/doctors/by-name/${name}`);

const DoctorService = { getAll, get, create, update, remove, getBySpecialty, getByName };

export default DoctorService;
