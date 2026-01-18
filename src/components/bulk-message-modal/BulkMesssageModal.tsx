import {
  ClockCircleOutlined,
  CloseCircleFilled,
  PaperClipOutlined,
  ProfileOutlined,
  SearchOutlined,
  SendOutlined,
} from "@ant-design/icons";
import {
  Button as Btn,
  Col,
  Dropdown,
  Flex,
  Form,
  Input,
  Menu,
  MenuProps,
  Modal,
  Select,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
  notification,
} from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { PAGINATION, PhoneNumberRegex, maxSize } from "src/constants/common";
import { returnElipsesText } from "src/constants/functions";
import {
  bulkContactData,
  bulkContactLoading,
} from "src/store/selectors/features/bulkContacts";
import { getContactLoading } from "src/store/selectors/features/contacts";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import { getTemplateData } from "src/store/selectors/features/template";
import { uploadFilesLoading } from "src/store/selectors/features/uploadFiles";
import { getUser } from "src/store/selectors/features/user";
import RequestAppAction from "src/store/slices/appActions";
import Colors from "src/themes/colors";
import "../../pages/conversations/converstions.scss";
import { AddBulkScheduleMessageModal } from "../bulk-schedule-mesage-modal";

const { Text } = Typography;

interface modalProps {
  openModal: (text?: string) => void;
  closeModal: () => void;
}

const BulkMessageModal = ({
  isModalVisible,
  setIsModalVisible,
  userData,
  setLoading,
  modalRef,
  isEdit,
  ref,
}: any) => {
  const dispatch = useDispatch();
  const contacts: any = useSelector(bulkContactData);
  const did = useSelector(getCurrentDidId);
  const user: any = useSelector(getUser);
  const templates: any = useSelector(getTemplateData);
  const bulkLoading = useSelector(bulkContactLoading);
  const [units, setUnits] = useState<number>(0);
  const [inputValue, setInputValue] = useState<string>("");
  const [form] = useForm();
  const { t } = useTranslation();
  const uploadFileRef: any = useRef<HTMLInputElement | null>(null);
  const [attachments, setAttachments] = useState<any>([]);
  const [characters, setCharacters] = useState<number>(0);
  const [totalCharacters, setTotalCharacters] = useState<String>("");
  const [selectedContacts, setSelectedContacts] = useState<any>([]);
  const isLoading = useSelector(getContactLoading);
  const scheduleBulkMessageRef = useRef<modalProps>();
  const [selectedPhoneNumbers, setSelectedPhoneNumbers] = useState<any>([]);
  const [msgContent, setMsgContent] = useState("");
  const [bulkContacts, setBulkContacts] = useState([]);
  const [newMessage, setNewMessage] = useState(false);
  const spinning = useSelector(uploadFilesLoading);
  const [scheduleMsgState, setScheduleMsgState] = useState(false);

  useEffect(() => {
    if (PhoneNumberRegex.test(value) && contacts?.items?.length < 1) {
      setSelectedContacts([
        { firstName: undefined, phoneNumber: value, temp: true },
      ]);
    } else {
      setSelectedContacts(contacts?.items ?? []);
    }
  }, [contacts]);

  useImperativeHandle(ref, () => ({
    closeModal: () => {
      form.resetFields();
      setCharacters(0);
      setUnits(0);
      modalRef?.current?.closeModal();
      setMsgContent("");
    },
  }));

  useEffect(() => {
    if (isEdit) {
      setTotalCharacters(form.getFieldValue("content"));
    }
  }, [form, isEdit]);

  useEffect(() => {
    const charactersLength = totalCharacters.length;
    const totalUnits = Math.floor(charactersLength / 160);
    const chr = charactersLength - (totalUnits || 0) * 160;

    if (charactersLength === 0 && attachments.length === 0) {
      setUnits(0);
    } else if (charactersLength > 0) {
      let val = totalUnits + 1 + attachments?.length * 3;
      setUnits(val);
    } else {
      let val = attachments?.length * 3;
      setUnits(val);
    }

    setCharacters(chr);
  }, [totalCharacters, attachments]);

  const handleTextChange = async (e: any) => {
    setTotalCharacters(e.target.value.trim());
  };

  const handleCancel = () => {
    form.resetFields();
    setCharacters(0);
    setUnits(0);
    setAttachments([]);
    setIsModalVisible(false);
    setMsgContent("");
  };

  useEffect(() => {
    const charactersLength = inputValue?.length;
    const totalUnits = Math.floor(charactersLength / 160);

    if (charactersLength === 0) {
      setUnits(0);
    } else {
      setUnits(totalUnits);
    }
  }, [inputValue]);

  const sendMessage = async (values: any) => {
    const phoneNumber = Array.isArray(values?.phoneNumber)
      ? values?.phoneNumber
      : [values?.phoneNumber];

    const numFixArr = phoneNumber?.map((i: string) => i?.replace(/[\s-]/g, ""));

    const updatedArr = numFixArr?.map((i: string) =>
      i?.startsWith("+1")
        ? i
        : i?.startsWith("1") && i?.length === 11
        ? `+${i}`
        : `+1${i}`
    );

    try {
      await form.validateFields();
      const data: any = {
        ...values,
        units: units,
        phoneNumber: updatedArr,
      };
      if (attachments.length > 0) {
        data["fileLocations"] = attachments;
      }
      dispatch(
        RequestAppAction.postMultipleMessage({
          id: did,
          data: data,
          cbSuccess: () => {
            handleCancel();
            notification.success({ message: t("notification.success") });
            dispatch(RequestAppAction.getUser({ id: user?.id }));
            dispatch(RequestAppAction.fetchConversations({ id: did }));
          },
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
      setLoading(false);
    } catch (e: any) {
      setLoading(false);
      return e;
    }
  };

  useEffect(() => {
    if (did) {
      dispatch(
        RequestAppAction.fetchBulkContacts({
          id: did,
          meta: { ...PAGINATION },
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
    }
  }, [did]);

  const fetchContacts = async (text: string) => {
    try {
      setLoading(true);
      setIsSearching(false);
      dispatch(
        RequestAppAction.fetchBulkContacts({
          id: did,
          meta: { ...PAGINATION, search: text },
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleMenuItemClick = (item: any) => {
    form.setFieldsValue({
      content: item.content,
    });
  };

  const items: MenuProps["items"] = templates?.items?.map(
    (template: { content: any; title: string }, index: any) => ({
      key: String(index),
      label: template.title,
      content: template?.content,
    })
  );

  const menu = (
    <Menu>
      {items?.map((menuItem: any, index: number) => (
        <Menu.Item onClick={() => handleMenuItemClick(menuItem)} key={index}>
          {menuItem.label}
        </Menu.Item>
      ))}
    </Menu>
  );

  const debounceFetch = async (text: string) => {
    fetchContacts(text);
  };

  const handleSearch = async (text: any) => {
    await debounceFetch(text);
  };

  useEffect(() => {
    return () => {
      setInputValue("");
      setUnits(0);
    };
  }, []);

  const upload = (e: any) => {
    const formData = new FormData();
    const files = e.target.files;
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.size > maxSize) {
        // Handle error: File size exceeds 5MB
        notification.error({
          message: t("common.fileSizeError", { name: file.name }),
        });

        return;
      }
    }

    for (const file of files) {
      formData.append("files", file);
    }

    dispatch(
      RequestAppAction.uploadFiles({
        data: formData,
        cbSuccess: (res: any) => {
          uploadFileRef.current.value = "";
          setAttachments((pre: any) => [...pre, ...res?.data]);
        },
        cbFailure: (e: string) => {
          uploadFileRef.current.value = "";
          notification.error({ message: e });
        },
      })
    );
  };

  useEffect(() => {
    if (!isModalVisible && did) {
      dispatch(
        RequestAppAction.fetchBulkContacts({
          id: did,
          meta: { ...PAGINATION },
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
    }

    return () => {
      setUnits(0);
      setCharacters(0);
    };
  }, [isModalVisible]);

  const [value, setValue] = useState<string>("");
  const [isSearching, setIsSearching] = useState(false);
  const selectRef = useRef<any>();

  useEffect(() => {
    if (did) {
      setIsSearching(true);
      const debounceTimeout = setTimeout(async () => {
        handleSearch(value);
      }, 800);

      return () => clearTimeout(debounceTimeout);
    }
  }, [value]);

  useEffect(() => {
    if (userData) {
      const num = userData?.phoneNumber;
      form.setFieldValue("phoneNumber", num);
      setNewMessage(true);
    }
  }, [userData]);

  useEffect(() => {
    if (newMessage) {
      setSelectedPhoneNumbers([form.getFieldValue("phoneNumber")]);
      setNewMessage(false);
    }
  }, [newMessage]);

  useEffect(() => {
    const numbers = form.getFieldValue("phoneNumber");
    const contactNames: any = [];
    contacts?.items?.map(
      (i: { phoneNumber: string; firstName: string; lastName: string }) => {
        if (numbers?.includes(i?.phoneNumber)) {
          contactNames?.push({
            phoneNumber: i?.phoneNumber,
            name: i?.firstName
              ? i?.firstName + (i?.lastName || "")
              : i?.phoneNumber,
          });
        }
      }
    );
    setBulkContacts(contactNames ?? []);
  }, [selectedPhoneNumbers]);

  const openScheduleMsgModal = () => {
    setScheduleMsgState(true);

    setMsgContent(form.getFieldValue("content"));
  };

  useEffect(() => {
    if (scheduleMsgState && selectedPhoneNumbers) {
      handleCancel();
      setTimeout(() => {
        scheduleBulkMessageRef?.current?.openModal(
          t("heading.scheduleMessage")
        );
        setScheduleMsgState(false);
      }, 100);
    }
  }, [scheduleMsgState]);
  return (
    <Modal
      centered
      open={isModalVisible}
      onCancel={handleCancel}
      title={
        <h1 className="font-size-24 font-weight-500">
          {t("modalHeading.newMessage")}
        </h1>
      }
      style={{ borderRadius: 50 }}
      className="add-convertion-modal"
      footer={[]}
    >
      <input
        ref={uploadFileRef}
        onChange={(e) => {
          if (attachments?.length < 7) {
            upload(e);
          }
        }}
        style={{ display: "none" }}
        type="file"
        multiple
      />
      <Spin spinning={spinning}>
        <Form form={form} onFinish={sendMessage}>
          <Flex vertical gap={10} style={{ padding: "1.3rem 0rem" }}>
            <Space direction="vertical" size={20} className="pb-5">
              <Space direction="vertical" style={{ width: "100%" }}>
                <label
                  className="font-size-16 font-weight-400"
                  style={{ color: Colors.Label }}
                >
                  {t("fields.selectContacts")}
                </label>
                <Form.Item
                  name={"phoneNumber"}
                  rules={[
                    {
                      required: true,
                      message: "Please select at least one contact",
                    },
                  ]}
                >
                  <Select
                    ref={selectRef}
                    mode="multiple"
                    style={{ width: "100%" }}
                    className="custom-select"
                    suffixIcon={
                      bulkLoading || isSearching ? (
                        <Spin size="small" />
                      ) : (
                        <SearchOutlined />
                      )
                    }
                    loading={bulkLoading || isSearching}
                    placeholder="Please select"
                    onInputKeyDown={(e) => {
                      if (e.key === "Enter" && (bulkLoading || isSearching)) {
                        e.stopPropagation();
                        e.preventDefault();
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (bulkLoading || isSearching)) {
                        e.stopPropagation();
                        e.preventDefault();
                      }
                    }}
                    onChange={() => {
                      const numbers = form.getFieldValue("phoneNumber");

                      setSelectedPhoneNumbers(numbers);
                    }}
                    onSelect={() => {
                      selectRef.current?.blur();

                      const numbers = form.getFieldValue("phoneNumber");
                      const contactNames: any = [];
                      contacts?.items?.map(
                        (i: {
                          phoneNumber: string;
                          firstName: string;
                          lastName: string;
                        }) => {
                          if (numbers?.includes(i?.phoneNumber)) {
                            contactNames?.push({
                              phoneNumber: i?.phoneNumber,
                              name: i?.firstName + (i?.lastName || ""),
                            });
                          }
                        }
                      );

                      setSelectedPhoneNumbers(numbers);

                      dispatch(
                        RequestAppAction.fetchBulkContacts({
                          id: did,
                          meta: { ...PAGINATION },
                          cbFailure: (e: string) => {
                            notification.error({ message: e });
                          },
                        })
                      );
                    }}
                    onClick={() => {
                      dispatch(
                        RequestAppAction.fetchBulkContacts({
                          id: did,
                          meta: { ...PAGINATION },
                          cbFailure: (e: string) => {
                            notification.error({ message: e });
                          },
                        })
                      );
                    }}
                    onSearch={(val) => {
                      setValue(val);
                    }}
                    filterOption={false}
                    options={selectedContacts.map((item: any) => ({
                      label: item?.firstName ? (
                        <div>
                          {item?.firstName + "   " + (item?.lastName || "")}
                        </div>
                      ) : (
                        item?.phoneNumber
                      ),
                      value: item?.phoneNumber,
                      key: item?.phoneNumber,
                    }))}
                  />
                </Form.Item>
              </Space>

              <div className="d-flex align-items-end pb-5">
                <Space direction="vertical" style={{ width: "100%" }}>
                  <div className="d-flex justify-content-between align-items-center">
                    <label
                      className="font-size-16 font-weight-400"
                      style={{ color: Colors.Label }}
                    >
                      {t("fields.message")}
                    </label>
                    <div className="d-flex">
                      <div>
                        {t("sideBar.chars")} {characters}/160
                      </div>
                      <div style={{ marginRight: "0.2rem" }} className="pl-5">
                        {t("sideBar.msgUnits")} {units}/10
                      </div>
                    </div>
                  </div>
                  <Form.Item
                    name={"content"}
                    rules={[
                      {
                        required: true,
                        message: "Please enter a message",
                      },
                    ]}
                  >
                    <Input.TextArea
                      style={{ resize: "none" }}
                      rows={10}
                      onChange={handleTextChange}
                      placeholder="Type your text here..."
                    />
                  </Form.Item>
                </Space>

                <div
                  className="d-flex align-items-end"
                  style={{ marginLeft: -210, marginBottom: 35 }}
                >
                  <Space size={25}>
                    <Dropdown overlay={menu} placement="topRight" arrow>
                      <Btn
                        icon={<ProfileOutlined />}
                        style={{ borderRadius: 50 }}
                      />
                    </Dropdown>
                    <Btn
                      onClick={() => {
                        const numbers = form.getFieldValue("phoneNumber");
                        if (numbers) {
                          if (Array.isArray(numbers) && numbers?.length > 0) {
                            setSelectedPhoneNumbers(numbers);
                            openScheduleMsgModal();
                          } else {
                            setSelectedPhoneNumbers([numbers]);
                            if ([numbers]?.length > 0) {
                              openScheduleMsgModal();
                            }
                          }
                        }
                      }}
                      icon={
                        <Tooltip title={t("tootlTip.ScheduleMsg")}>
                          <ClockCircleOutlined />
                        </Tooltip>
                      }
                      style={{ borderRadius: 50 }}
                    />
                    <Btn
                      onClick={() => uploadFileRef.current?.click()}
                      icon={
                        <Tooltip title={t("tootlTip.attachFile")}>
                          <PaperClipOutlined />
                        </Tooltip>
                      }
                      style={{ borderRadius: 50 }}
                    />
                    {units > 10 ? (
                      <Tooltip
                        trigger={"hover"}
                        color="red"
                        title={t("message.unitError")}
                      >
                        <Btn
                          disabled={true}
                          type="text"
                          icon={
                            <SendOutlined
                              style={{ fontSize: "1.5rem", color: "#000" }}
                            />
                          }
                          style={{ border: "none", background: "transparent" }}
                        />
                      </Tooltip>
                    ) : (
                      <Btn
                        htmlType="submit"
                        type="text"
                        icon={
                          <SendOutlined
                            style={{ fontSize: "1.5rem", color: "#000" }}
                          />
                        }
                        style={{ border: "none", background: "transparent" }}
                      />
                    )}
                  </Space>
                </div>
              </div>
              {attachments?.length > 0 && (
                <Col
                  style={{
                    display: "flex",
                  }}
                  span={24}
                >
                  {attachments?.map((i: string, ind: number) => (
                    <div
                      style={{ position: "relative", marginRight: "0.5rem" }}
                    >
                      <Tag
                        onClick={() => {
                          window.open(i, "_blank");
                        }}
                        style={{ background: Colors.white, borderRadius: 4 }}
                      >
                        <Text
                          key={ind}
                          className="font-size-14"
                          style={{
                            display: "flex",
                          }}
                        >
                          {returnElipsesText(i)}
                        </Text>
                      </Tag>
                      <CloseCircleFilled
                        onClick={() => {
                          const arr = attachments;
                          setAttachments(arr.filter((item: any) => item !== i));
                        }}
                        style={{
                          color: Colors.red,
                          position: "absolute",
                          top: -10,
                          right: 0,
                          zIndex: 2,
                        }}
                      />
                    </div>
                  ))}
                </Col>
              )}
            </Space>
          </Flex>
        </Form>
      </Spin>
      <AddBulkScheduleMessageModal
        modalRef={scheduleBulkMessageRef}
        setSelectedPhoneNumber={setSelectedPhoneNumbers}
        phoneNumbers={selectedPhoneNumbers}
        content={msgContent}
        bulkContacts={bulkContacts}
        images={attachments}
      />
    </Modal>
  );
};

export default BulkMessageModal;
