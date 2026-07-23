import { useState } from 'react';
import { Typography } from 'antd';
import PageHeader from '../components/common/PageHeader';
import PositionTable from '../components/teacherPosition/PositionTable';
import PositionCreateDrawer from '../components/teacherPosition/PositionCreateDrawer';
import useTeacherPositions from '../hooks/useTeacherPositions';

const { Title } = Typography;

export default function TeacherPositionPage() {
    const { data, loading, reload } = useTeacherPositions();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingRecord, setEditingRecord] = useState(null);

    const openCreate = () => {
        setEditingRecord(null);
        setDrawerOpen(true);
    };

    const openEdit = (record) => {
        setEditingRecord(record);
        setDrawerOpen(true);
    };

    return (
        <div>
            <Title level={4} style={{ marginBottom: 16 }}>
                Danh sách Vị trí công tác
            </Title>

            <PageHeader
                showSearch={false}
                onReload={reload}
                onCreate={openCreate}
                createLabel="Tạo"
            />

            <PositionTable data={data} loading={loading} onEdit={openEdit} />

            <PositionCreateDrawer
                open={drawerOpen}
                editingRecord={editingRecord}
                onClose={() => setDrawerOpen(false)}
                onSuccess={reload}
            />
        </div>
    );
}