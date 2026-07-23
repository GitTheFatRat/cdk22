import { useCallback, useEffect, useState } from 'react';
import { message } from 'antd';
import teacherPositionApi from '../api/teacherPositionApi';

export default function useTeacherPositions() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchPositions = useCallback(async () => {
        setLoading(true);
        try {
            const res = await teacherPositionApi.getAll();
            setData(res.data || res || []);
        } catch (err) {
            message.error(err.message || 'Cannot load teacher position');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchPositions();
    }, [fetchPositions]);

    const reload = () => fetchPositions();

    return { data, loading, reload };
}