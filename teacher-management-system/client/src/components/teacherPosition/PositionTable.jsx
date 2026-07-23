import { Table, Button } from 'antd';
import { SettingOutlined } from '@ant-design/icons';
import StatusTag from '../common/StatusTag';

export default function PositionTable({ data, loading, onEdit }) {
    const columns = [
        {
            title: 'STT',
            key: 'stt',
            width: 60,
            render: (_, __, index) => index + 1,
        },
        {
            title: 'Mã',
            dataIndex: 'code',
            key: 'code',
            width: 120,
        },
        {
            title: 'Tên',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Trạng thái',
            dataIndex: 'isActive',
            key: 'isActive',
            width: 140,
            render: (isActive) => <StatusTag isActive={isActive} activeText="Hoạt động" inactiveText="Ngừng" />,
        },
        {
            title: 'Mô tả',
            dataIndex: 'des',
            key: 'des',
        },
        {
            title: '',
            key: 'action',
            width: 50,
            render: (_, record) => (
                <Button
                    type="text"
                    icon={<SettingOutlined />}
                    onClick={() => onEdit?.(record)}
                />
            ),
        },
    ];

    return (
        <Table
            rowKey="_id"
            loading={loading}
            dataSource={data}
            columns={columns}
            pagination={false}
        />
    );
}