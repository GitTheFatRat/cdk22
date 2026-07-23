import { Table, Avatar, Typography, Button } from 'antd';
import { UserOutlined, EyeOutlined } from '@ant-design/icons';
import StatusTag from '../common/StatusTag';

const { Text } = Typography;

function getHighestDegree(degrees = []) {
    if (!degrees.length) return null;
    const order = { Doctor: 3, Master: 2, Bachelor: 1 };
    const labelMap = { Doctor: 'Tiến sĩ', Master: 'Thạc sĩ', Bachelor: 'Cử nhân' };
    const highest = [...degrees].sort((a, b) => (order[b.type] || 0) - (order[a.type] || 0))[0];
    return { label: labelMap[highest.type] || highest.type, major: highest.major };
}

export default function TeacherTable({ data, loading, pagination, onChangePage, onViewDetail }) {
    const columns = [
        {
            title: 'Mã',
            dataIndex: 'code',
            key: 'code',
            width: 130,
        },
        {
            title: 'Giáo viên',
            key: 'teacher',
            render: (_, record) => {
                const user = record.userId || {};
                return (
                    <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                        <Avatar icon={<UserOutlined />} src={user.avatar} />
                        <div>
                            <div style={{ fontWeight: 600 }}>{user.name || '—'}</div>
                            <div style={{ fontSize: 12, color: '#6b7280', fontStyle: 'italic' }}>
                                {user.email}
                            </div>
                            <div style={{ fontSize: 12, color: '#6b7280', fontStyle: 'italic' }}>
                                {user.phoneNumber}
                            </div>
                        </div>
                    </div>
                );
            },
        },
        {
            title: 'Trình độ (cao nhất)',
            key: 'degree',
            render: (_, record) => {
                const highest = getHighestDegree(record.degrees);
                if (!highest) return <Text type="secondary">N/A</Text>;
                return (
                    <div>
                        <div>Bậc: {highest.label}</div>
                        <div style={{ color: '#6b7280' }}>Chuyên ngành: {highest.major}</div>
                    </div>
                );
            },
        },
        {
            title: 'Bộ môn',
            dataIndex: 'subject',
            key: 'subject',
            width: 90,
            render: (value) => value || <Text type="secondary">N/A</Text>,
        },
        {
            title: 'TT Công tác',
            key: 'positions',
            render: (_, record) =>
                (record.teacherPositionsId || []).map((p) => p.name).join(', ') || (
                    <Text type="secondary">N/A</Text>
                ),
        },
        {
            title: 'Địa chỉ',
            key: 'address',
            render: (_, record) => record.userId?.address || '—',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (isActive) => <StatusTag isActive={isActive} />,
        },
        {
            title: 'Hành động',
            key: 'action',
            width: 110,
            render: (_, record) => (
                <Button
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => onViewDetail?.(record)}
                >
                    Chi tiết
                </Button>
            ),
        },
    ];

    return (
        <Table
            rowKey="_id"
            loading={loading}
            dataSource={data}
            columns={columns}
            pagination={{
                current: pagination.page,
                pageSize: pagination.limit,
                total: pagination.total,
                showSizeChanger: true,
                pageSizeOptions: [10, 20, 50],
                showTotal: (total) => `Tổng: ${total}`,
                onChange: onChangePage,
            }}
        />
    );
}