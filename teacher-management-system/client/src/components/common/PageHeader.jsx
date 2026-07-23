import { Input, Button, Space } from 'antd';
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons';
export default function PageHeader({
    search,
    onSearchChange,
    onSearch,
    onReload,
    onCreate,
    createLabel = 'Tạo mới',
    showSearch = true,
}) {
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
                gap: 8,
                marginBottom: 16,
            }}
        >
            {showSearch && (
                <Input
                    allowClear
                    placeholder="Tìm kiếm thông tin"
                    prefix={<SearchOutlined style={{ color: '#9ca3af' }} />}
                    value={search}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    onPressEnter={onSearch}
                    style={{ width: 260 }}
                />
            )}
            <Space>
                <Button icon={<ReloadOutlined />} onClick={onReload}>
                    Reload Data
                </Button>
                <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
                    {createLabel}
                </Button>
            </Space>
        </div>
    );
}