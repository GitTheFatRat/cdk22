import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import teacherApi from '../api/teacherApi';

export default function useTeachers() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
    });

    const fetchTeachers = useCallback(async () => {
        setLoading(true);
        try {
            const res = await teacherApi.getAll({
                page: pagination.page,
                limit: pagination.limit,
                search: search || undefined,
            });
            setData(res.data || []);
            setPagination((prev) => ({ ...prev, total: res.total || 0 }));
        } catch (err) {
            message.error(err.message || 'Cannot load teacher data list');
        } finally {
            setLoading(false);
        }
    }, [pagination.page, pagination.limit, search]);

    useEffect(() => {
        fetchTeachers();
    }, [fetchTeachers]);

    const changePage = (page, limit) => {
        setPagination((prev) => ({ ...prev, page, limit }));
    };

    const reload = () => fetchTeachers();

    return {
        data,
        loading,
        pagination,
        search,
        setSearch,
        changePage,
        reload,
    };
}