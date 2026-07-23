import { Tag } from 'antd';

export default function StatusTag({ isActive, activeText = 'Working', inactiveText = 'Stop' }) {
    return (
        <Tag color={isActive ? 'success' : 'default'} style={{ fontWeight: 500, borderRadius: 4 }}>
            {isActive ? activeText : inactiveText}
        </Tag>
    );
}