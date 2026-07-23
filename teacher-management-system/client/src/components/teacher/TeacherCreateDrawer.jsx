import { useEffect, useState } from 'react';
import { Drawer, Form, Input, DatePicker, Select, Upload, Avatar, Button, Divider, message } from 'antd';
import { UserOutlined, InboxOutlined, SaveOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import teacherApi from '../../api/teacherApi';
import useTeacherPositions from '../../hooks/useTeacherPositions';
import DegreeForm from './DegreeForm';

export default function TeacherCreateDrawer({ open, onClose, onSuccess }) {
    const [form] = Form.useForm();
    const [submitting, setSubmitting] = useState(false);
    const { data: positions } = useTeacherPositions();

    useEffect(() => {
        if (open) {
            form.resetFields();
            form.setFieldsValue({ degrees: [] });
        }
    }, [open, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            setSubmitting(true);

            const payload = {
                name: values.name,
                dob: values.dob ? values.dob.toISOString() : undefined,
                phoneNumber: values.phoneNumber,
                email: values.email,
                identity: values.identity,
                address: values.address,
                teacherPositionsId: values.teacherPositionsId,
                degrees: (values.degrees || []).map((d) => ({
                    ...d,
                    isGraduated: !!d.isGraduated,
                })),
            };

            await teacherApi.create(payload);
            message.success('Tạo thông tin giáo viên thành công');
            onSuccess?.();
            onClose?.();
        } catch (err) {
            if (err?.errorFields) return;
            message.error(err.message || 'Tạo giáo viên thất bại');
        } finally {
            setSubmitting(false);
        }
    };

    const positionOptions = positions.map((p) => ({ value: p._id, label: p.name }));

    return (
        <Drawer
            title="Tạo thông tin giáo viên"
            width={780}
            open={open}
            onClose={onClose}
            destroyOnClose
            extra={
                <Button type="primary" icon={<SaveOutlined />} loading={submitting} onClick={handleSubmit}>
                    Lưu
                </Button>
            }
        >
            <Form form={form} layout="vertical">
                <div style={{ display: 'flex', gap: 24 }}>
                    <Form.Item name="avatar" label={null}>
                        <Upload.Dragger showUploadList={false} beforeUpload={() => false} style={{ width: 140, height: 140 }}>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                                <Avatar size={64} icon={<UserOutlined />} />
                                <InboxOutlined style={{ color: '#9ca3af' }} />
                                <span style={{ fontSize: 12, color: '#6b7280' }}>Upload file</span>
                                <span style={{ fontSize: 12, color: '#2563eb' }}>Chọn ảnh</span>
                            </div>
                        </Upload.Dragger>
                    </Form.Item>

                    <div style={{ flex: 1 }}>
                        <Divider orientation="left" orientationMargin={0} style={{ fontWeight: 600, color: '#0f2942' }}>
                            Thông tin cá nhân
                        </Divider>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
                            <Form.Item name="name" label="Họ và tên" rules={[{ required: true, message: 'Vui lòng nhập họ tên' }]}>
                                <Input placeholder="VD: Nguyễn Văn A" />
                            </Form.Item>
                            <Form.Item name="dob" label="Ngày sinh" rules={[{ required: true, message: 'Vui lòng chọn ngày sinh' }]}>
                                <DatePicker
                                    style={{ width: '100%' }}
                                    format="DD/MM/YYYY"
                                    placeholder="Chọn ngày sinh"
                                    disabledDate={(d) => d && d.isAfter(dayjs())}
                                />
                            </Form.Item>
                            <Form.Item
                                name="phoneNumber"
                                label="Số điện thoại"
                                rules={[{ required: true, message: 'Vui lòng nhập số điện thoại' }]}
                            >
                                <Input placeholder="Nhập số điện thoại" />
                            </Form.Item>
                            <Form.Item
                                name="email"
                                label="Email"
                                rules={[
                                    { required: true, message: 'Vui lòng nhập email' },
                                    { type: 'email', message: 'Email không hợp lệ' },
                                ]}
                            >
                                <Input placeholder="example@school.edu.vn" />
                            </Form.Item>
                            <Form.Item
                                name="identity"
                                label="Số CCCD"
                                rules={[{ required: true, message: 'Vui lòng nhập số CCCD' }]}
                            >
                                <Input placeholder="Nhập số CCCD" />
                            </Form.Item>
                            <Form.Item
                                name="address"
                                label="Địa chỉ"
                                rules={[{ required: true, message: 'Vui lòng nhập địa chỉ' }]}
                            >
                                <Input placeholder="Địa chỉ thường trú" />
                            </Form.Item>
                        </div>
                    </div>
                </div>

                <Divider orientation="left" orientationMargin={0} style={{ fontWeight: 600, color: '#0f2942' }}>
                    Thông tin công tác
                </Divider>
                <Form.Item
                    name="teacherPositionsId"
                    label="Vị trí công tác"
                    rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 vị trí công tác' }]}
                >
                    <Select mode="multiple" placeholder="Chọn các vị trí công tác" options={positionOptions} />
                </Form.Item>

                <Divider orientation="left" orientationMargin={0} style={{ fontWeight: 600, color: '#0f2942' }}>
                    Học vị
                </Divider>
                <DegreeForm />
            </Form>
        </Drawer>
    );
}