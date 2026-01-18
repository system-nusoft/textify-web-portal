import {
  CloseCircleFilled,
  CloseOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Button,
  Form,
  Input,
  Modal,
  Space,
  Typography,
  notification,
} from "antd";
import { useForm } from "antd/es/form/Form";
import { forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { PAGINATION } from "src/constants/common";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import { getCurrentGroup } from "src/store/selectors/features/selectedGroup";
import RequestAppAction from "src/store/slices/appActions";
import { selectGroup } from "src/store/slices/features/selectedGroup";
import "./style.scss";
const { Title, Text } = Typography;

interface EditProp {
  editItem?: any;
}

const EditGroupModal = forwardRef(({editItem}:EditProp, ref: any) => {
  const { t } = useTranslation();
  const [show, setShow] = useState(false);
  const dispatch = useDispatch();
  const did = useSelector(getCurrentDidId);
  const selectedGroup: any = useSelector(getCurrentGroup);
  const [form] = useForm();

  useImperativeHandle(ref, () => ({
    closeModal: () => {
      setShow(false);
    },
    openModal: () => {
      setShow(true);
    },
  }));

  useEffect(() => {
    if (show) {
      form.setFieldsValue({
        groupName: editItem?.name,
      });
    }
  }, [show]);

  return (
    <Modal
      centered
      destroyOnClose
      open={show}
      className="edit-modal"
      okButtonProps={{ htmlType: "submit" }}
      closeIcon={
        <CloseOutlined
          onClick={() => {
            setShow(false);
          }}
        />
      }
      title={
        <Title className="font-size-24 font-weight-500">
          {t("heading.editGroup")}
        </Title>
      }
      footer={[
        <Button
          key="submit"
          onClick={() => {
            setShow(false);
          }}
        >
          {t("button.cancel")}
        </Button>,
        <Button
          key="submit"
          type="primary"
          onClick={() => {
            form
              .validateFields()
              .then((res) => {
                const param = {
                  name: res?.groupName,
                };
                dispatch(
                  RequestAppAction.updateGroupName({
                    id: did,
                    groupId: editItem?.id,
                    data: param,
                    cbSuccess: (res: any) => {
                      dispatch(
                        RequestAppAction.fetchGroupList({
                          id: did,
                          meta: PAGINATION,
                        })
                      );
                      dispatch(
                        selectGroup({ ...selectedGroup, name: res?.data?.name })
                      );
                      setShow(false);
                    },
                    cbFailure: (e: string) => {
                      notification.error({ message: e });
                    },
                  })
                );
              })
              .catch(() => {
                return;
              });
          }}
        >
          {t("button.save")}
        </Button>,
      ]}
    >
      <Form form={form} name="editGroup">
        <Space direction="vertical" style={{ width: "100%" }}>
          <Form.Item
            rules={[{ required: true, message: t("fields.nameError") }]}
            name={"groupName"}
            initialValue={selectedGroup?.name}
            style={{ width: "100%" }}
          >
            <Input
              style={{ width: "100%" }}
              prefix={<UserOutlined className="site-form-item-icon" />}
              suffix={
                <CloseCircleFilled
                  onClick={() => {
                    form.setFieldsValue({ groupName: "" });
                  }}
                  style={{ color: "rgba(0,0,0,.45)" }}
                />
              }
            />
          </Form.Item>
        </Space>
      </Form>
    </Modal>
  );
});

export default EditGroupModal;
