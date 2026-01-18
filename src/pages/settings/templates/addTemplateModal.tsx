import { Form, Input, Space, Spin, Tooltip, Typography } from "antd";
import { forwardRef, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Button from "../../../components/button";
import { TextifyModal } from "../../../components/modal";
import "../setting.scss";

interface ModalProps {
  dId: number | null;
  isEdit: boolean;
  onUpdate: (i: any, it: any) => void;
  onSave: (i: any, it: any) => void;
  form: any;
}

export const AddTemplateModal = forwardRef(
  ({ dId, form, isEdit, onUpdate, onSave }: ModalProps, ref: any) => {
    const { Text } = Typography;
    const { t } = useTranslation();

    const [units, setUnits] = useState<number>(0);
    const [characters, setCharacters] = useState<number>(0);
    const [totalCharacters, setTotalCharacters] = useState<String>("");

    useEffect(() => {
      if (isEdit) {
        setTotalCharacters(form.getFieldValue("content"));
      }
    }, [form, isEdit]);

    useEffect(() => {
      const charactersLength = totalCharacters?.length;
      const totalUnits = Math.floor(charactersLength / 160);
      const chr = charactersLength - (totalUnits || 0) * 160;
      if (charactersLength === 0) {
        setUnits(0);
      } else {
        setUnits(totalUnits + 1);
      }

      setCharacters(chr);
    }, [totalCharacters]);

    const handleTextChange = async (e: any) => {
      setTotalCharacters(e.target.value?.trim());
    };

    return (
      <div style={{ zIndex: 9999 }}>
        <TextifyModal
          ref={ref}
          afterClose={() => (setUnits(0), setCharacters(0))}
          className="template-Modal"
        >
          <Space direction="vertical" size={20} style={{ width: "100%" }}>
            <Spin spinning={false}>
              <Form
                onFinish={(values) =>
                  isEdit
                    ? onUpdate(values, form.getFieldValue("id"))
                    : onSave(values, dId)
                }
                form={form}
                name="templateForm"
              >
                <Space direction="vertical" size={12} style={{ width: "100%" }}>
                  <Form.Item
                    name="title"
                    rules={[{ required: true, message: "Please Add Title" }]}
                  >
                    <Input
                      placeholder="Template Name"
                      size="large"
                      type="text"
                    />
                  </Form.Item>
                  <div className="d-flex align-items-center justify-content-right">
                    <Text>
                      {t("sideBar.chars")} {characters}/160
                      <span className="pl-5">
                        {t("sideBar.msgUnits")} {units}/10
                      </span>
                    </Text>
                  </div>
                  <div>
                    <Form.Item
                      style={{ width: "100%" }}
                      name="content"
                      rules={[
                        {
                          required: true,
                          message: "Please Enter Template Content",
                        },
                        {
                          validator: (_, value) => {
                            if (value && value.length > 1600) {
                              return Promise.reject(
                                "Content length cannot exceed 1600 characters"
                              );
                            }
                            return Promise.resolve();
                          },
                        },
                      ]}
                    >
                      <Input.TextArea
                        rows={6}
                        placeholder="Type your text here..."
                        onChange={handleTextChange}
                        style={{ resize: "none" }}
                      />
                    </Form.Item>
                  </div>
                  <Space
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      paddingTop: "2rem",
                    }}
                  >
                    <Button
                      onBtnClick={() => (
                        ref?.current?.closeModal(), form.resetFields()
                      )}
                      title={"Cancel"}
                      btnClass="white_btn"
                    />
                    {units > 10 ? (
                      <Tooltip open color="red" title={t("message.unitError")}>
                        <Button
                          disabled={true}
                          title={"Save Changes"}
                          buttonType="button"
                        />
                      </Tooltip>
                    ) : (
                      <Button title={"Save Changes"} buttonType="submit" />
                    )}
                  </Space>
                </Space>
              </Form>
            </Spin>
          </Space>
        </TextifyModal>
      </div>
    );
  }
);
