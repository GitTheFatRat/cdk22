import { useEffect, useState } from 'react';
import { Drawer, Form, Input, Radio, Button, message } from 'antd';
import { SaveOutlined } from '@ant-design/icons';
import teacherPositionApi from '../../api/teacherPositionApi';

const { TextArea } = Input;

export default function PositionCreateDrawer({ open, onClose, onSuccess, editingRecord }) {
    const [form] = Form.useForm();
    const [submitting, setSubmitting] = useState(false);
    const isEditing = !!editingRecord;

    useEffect(() => {
        if (open) {
            form.resetFields();
            if (editingRecord) {
                form.setFieldsValue({
                    code: editingRecord.code,
                    name: editingRecord.name,
                    des: editingRecord.des,
                    isActive: editingRecord.isActive,
                });
            } else {
                form.setFieldsValue({ isActive: true });
            }
        }
    }, [open, editingRecord, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            setSubmitting(true);

            if (isEditing) {
                await teacherPositionApi.update(editingRecord._id, values);
                message.success('Cập nhật vị trí công tác thành công');
            } else {
                await teacherPositionApi.create(values);
                message.success('Tạo vị trí công tác thành công');
            }

            onSuccess?.();
            onClose?.();
        } catch (err) {
            if (err?.errorFields) return;
            message.error(err.message || 'Failed');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Drawer
            title="Vị trí công tác"
            width={480}
            open={open}
            onClose={onClose}
            destroyOnClose
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="code"
                    label="Mã"
                    rules={[{ required: true, message: 'Vui lòng nhập mã' }]}
                >
                    <Input placeholder="VD: GVBM" disabled={isEditing} />
                </Form.Item>

                <Form.Item
                    name="name"
                    label="Tên"
                    rules={[{ required: true, message: 'Vui lòng nhập tên vị trí' }]}
                >
                    <Input placeholder="VD: Giáo viên bộ môn" />
                </Form.Item>

                <Form.Item
                    name="des"
                    label="Mô tả"
                    rules={[{ required: true, message: 'Vui lòng nhập mô tả' }]}
                >
                    <TextArea rows={4} placeholder="Mô tả vị trí công tác" />
                </Form.Item>

                <Form.Item name="isActive" label="Trạng thái" rules={[{ required: true }]}>
                    <Radio.Group buttonStyle="solid">
                        <Radio.Button value={true}>Hoạt động</Radio.Button>
                        <Radio.Button value={false}>Ngừng</Radio.Button>
                    </Radio.Group>
                </Form.Item>

                <Form.Item style={{ textAlign: 'right', marginTop: 24 }}>
                    <Button type="primary" icon={<SaveOutlined />} loading={submitting} onClick={handleSubmit}>
                        Lưu
                    </Button>
                </Form.Item>
            </Form>
        </Drawer>
    );
}