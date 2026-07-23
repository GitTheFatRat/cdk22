import { Form, Input, InputNumber, Select, Switch, Button, Empty } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';

const DEGREE_TYPE_OPTIONS = [
    { value: 'Bachelor', label: 'Cử nhân' },
    { value: 'Master', label: 'Thạc sĩ' },
    { value: 'Doctorate', label: 'Tiến sĩ' },
];
export default function DegreeForm() {
    return (
        <Form.List name="degrees">
            {(fields, { add, remove }) => (
                <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                        <span style={{ fontWeight: 600, color: '#0f2942' }}>Học vị</span>
                        <Button size="small" icon={<PlusOutlined />} onClick={() => add({ isGraduated: true })}>
                            Thêm
                        </Button>
                    </div>

                    {fields.length === 0 && (
                        <Empty description="Trống" image={Empty.PRESENTED_IMAGE_SIMPLE} style={{ margin: '24px 0' }} />
                    )}

                    {fields.map((field) => (
                        <div
                            key={field.key}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '1fr 1.4fr 1.4fr 1fr 0.8fr auto',
                                gap: 8,
                                alignItems: 'center',
                                marginBottom: 8,
                                padding: '8px',
                                background: '#f9fafb',
                                borderRadius: 6,
                            }}
                        >
                            <Form.Item name={[field.name, 'type']} noStyle rules={[{ required: true, message: 'Chọn bậc' }]}>
                                <Select placeholder="Bậc" options={DEGREE_TYPE_OPTIONS} />
                            </Form.Item>

                            <Form.Item name={[field.name, 'school']} noStyle rules={[{ required: true, message: 'Nhập trường' }]}>
                                <Input placeholder="Trường" />
                            </Form.Item>

                            <Form.Item name={[field.name, 'major']} noStyle rules={[{ required: true, message: 'Nhập chuyên ngành' }]}>
                                <Input placeholder="Chuyên ngành" />
                            </Form.Item>

                            <Form.Item name={[field.name, 'year']} noStyle rules={[{ required: true, message: 'Nhập năm' }]}>
                                <InputNumber placeholder="Năm tốt nghiệp" min={1980} max={2010} style={{ width: '100%' }} />
                            </Form.Item>

                            <Form.Item name={[field.name, 'isGraduated']} valuePropName="checked" noStyle>
                                <Switch checkedChildren="Đã TN" unCheckedChildren="Chưa TN" />
                            </Form.Item>

                            <Button
                                danger
                                type="text"
                                icon={<DeleteOutlined />}
                                onClick={() => remove(field.name)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </Form.List>
    );
}