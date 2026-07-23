import axiosClient from './axiosClient';

const teacherPositionApi = {
    getAll: () => axiosClient.get('/teacher-positions'),

    create: (payload) => axiosClient.post('/teacher-positions', payload),

    update: (id, payload) => axiosClient.put(`/teacher-positions/${id}`, payload),

    remove: (id) => axiosClient.delete(`/teacher-positions/${id}`),
};

export default teacherPositionApi;