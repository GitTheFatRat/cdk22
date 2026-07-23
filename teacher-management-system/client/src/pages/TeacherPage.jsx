import { useState } from 'react';
import { Typography } from 'antd';
import PageHeader from '../components/common/PageHeader';
import TeacherTable from '../components/teacher/TeacherTable';
import TeacherCreateDrawer from '../components/teacher/TeacherCreateDrawer';
import useTeachers from '../hooks/useTeachers';

const { Title } = Typography;

export default function TeacherPage() {
    const {
        data,
        loading,
        pagination,
        search,
        setSearch,
        changePage,
        reload,
    } = useTeachers();

    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
        <div>
            <Title level={4} style={{ marginBottom: 16 }}>
                Danh sách Giáo viên
            </Title>

            <PageHeader
                search={search}
                onSearchChange={setSearch}
                onSearch={reload}
                onReload={reload}
                onCreate={() => setDrawerOpen(true)}
                createLabel="Tạo mới"
            />

            <TeacherTable
                data={data}
                loading={loading}
                pagination={pagination}
                onChangePage={changePage}
                onViewDetail={() => {
                    /* TODO: mở Drawer chi tiết — sẽ bổ sung ở bước sau */
                }}
            />

            <TeacherCreateDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                onSuccess={reload}
            />
        </div>
    );
}