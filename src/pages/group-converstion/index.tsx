import {
  CloseCircleFilled,
  EditOutlined,
  FileZipOutlined,
  PaperClipOutlined,
  ProfileOutlined,
  SaveOutlined,
  SearchOutlined,
  SendOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Col,
  Dropdown,
  Flex,
  Form,
  Input,
  Layout,
  Menu,
  MenuProps,
  Modal,
  Row,
  Select,
  SelectProps,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
  notification,
} from "antd";
import { useForm } from "antd/es/form/Form";
import TextArea from "antd/es/input/TextArea";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import EditGroupModal from "src/components/group-name-modal";
import ListingGroups from "src/components/listing-groups";
import { PAGINATION, PhoneNumberRegex, maxSize } from "src/constants/common";
import {
  capitalize,
  formattedTime,
  returnElipsesText,
} from "src/constants/functions";
import { LocalStorageService } from "src/services/local-storage";
import { getContactData } from "src/store/selectors/features/contacts";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import {
  getGroupMessageData,
  getGroupsMessageLoading,
} from "src/store/selectors/features/groupMessages";
import { getCurrentGroup } from "src/store/selectors/features/selectedGroup";
import { getTemplateData } from "src/store/selectors/features/template";
import { uploadFilesLoading } from "src/store/selectors/features/uploadFiles";
import RequestAppAction from "src/store/slices/appActions";
import Colors from "src/themes/colors";
import { AddTemplateModal } from "../settings/templates/addTemplateModal";
import "./converstions.scss";
const { Header, Sider, Content } = Layout;
const { Title } = Typography;

interface Message {
  text: string;
  sender: string;
}

interface modalProps {
  openModal: (text: string) => void;
  closeModal: () => void;
}

const { Text } = Typography;

const localStorageService = new LocalStorageService();

let groupId: any;
let didId: any;

const GroupConverstion = () => {
  const templateModalRef = useRef<modalProps>();
  const [inputValue, setInputValue] = useState<string>("");
  const getMessages: any = useSelector(getGroupMessageData);
  const [loading, setIsloading] = useState(true);
  const isLoading = useSelector(getGroupsMessageLoading);
  const dispatch = useDispatch();
  const selectedGroup: any = useSelector(getCurrentGroup);
  const did = useSelector(getCurrentDidId);
  const eidtModalRef = useRef<any>(null);
  const scrollRef: any = useRef(null);
  const [isContactGroupModal, setIsContactGroupModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [scrollFetch, setScrollFetch] = useState(false);
  const [pagination, setPagination] = useState(PAGINATION);
  const [attachments, setAttachments] = useState<any>([]);
  const isUploading = useSelector(uploadFilesLoading);
  const [units, setUnits] = useState<number>(0);
  const [characters, setCharacters] = useState<number>(0);
  const [messages, setMessages] = useState<any>(null);
  const { t } = useTranslation();
  const templates: any = useSelector(getTemplateData);
  const uploadFileRef: any = useRef<HTMLInputElement | null>(null);
  const contacts: any = useSelector(getContactData);
  const [firstLoad, setFirstLoad] = useState(true);

  groupId = selectedGroup?.id;
  didId = did;

  const [form] = useForm();
  const items: MenuProps["items"] = templates?.items?.map(
    (template: { content: any; title: string }, index: any) => ({
      key: String(index),
      label: template.title,
      content: template?.content,
    })
  );

  const options: SelectProps["options"] = contacts?.items?.map(
    (contact: any) => ({
      label: (
        <span>
          {" "}
          {contact.firstName ? (
            <Text>
              {contact.firstName + " " + contact?.lastName ??
                "" + " " + contact.companyName ??
                " "}
            </Text>
          ) : (
            contact.phoneNumber
          )}
        </span>
      ),
      value: contact.phoneNumber,
      key: contact.id,
      disabled: !PhoneNumberRegex.test(contact.phoneNumber),
    })
  );

  useEffect(() => {
    if (!isLoading) {
      setIsloading(false);
    }
  }, [getGroupsMessageLoading]);

  items?.push({ key: "Add New Template", label: "Add New Template" });

  const add = () => {
    form.resetFields();
    setTimeout(() => {
      templateModalRef?.current?.openModal(`Create New Template`);
    }, 100);
  };
  const handleMenuItemClick = (item: any) => {
    if (item.key === "Add New Template") {
      add();
    } else {
      setInputValue(item.content);
    }
  };
  const menu = (
    <Menu>
      {items?.map((menuItem: any, index: number) => (
        <Menu.Item onClick={() => handleMenuItemClick(menuItem)} key={index}>
          {menuItem.label}
        </Menu.Item>
      ))}
    </Menu>
  );
  const fetchTemplateData = () => {
    dispatch(
      RequestAppAction.fetchTemplate({
        id: did,
        meta: PAGINATION,
        cbFailure: (e: string) => {
          notification.error({ message: e });
        },
      })
    );
  };

  useEffect(() => {
    if (did && selectedGroup) {
      fetchTemplateData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [did]);
  useEffect(() => {
    if (scrollFetch) {
      const handler = setTimeout(() => {
        dispatch(
          RequestAppAction.fetchGroupMessages({
            id: did,
            groupId: selectedGroup?.id,
            meta: pagination,
            cbSuccess: (data: any) => {
              let arr = [...data?.data?.items];
              setMessages((pre: any) => ({
                ...pre,
                items: [...messages.items, ...arr],
              }));

              setPagination((pre: any) => ({
                ...pre,
                page: pagination.page + 1,
              }));

              setScrollFetch(false);
            },
            cbFailure: (e: string) => {
              setScrollFetch(false);
              notification.error({ message: e });
            },
          })
        );
      }, 300);

      return () => {
        clearTimeout(handler);
      };
    }
  }, [scrollFetch]);

  const onScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const isNearTop = clientHeight - scrollHeight;

      if (-scrollTop + 10 > -isNearTop) {
        if (pagination.page <= getMessages?.meta?.totalPages) {
          setScrollFetch(true);
        }
      }
    }
  };

  useEffect(() => {
    if (getMessages && !scrollFetch) {
      setMessages({ ...getMessages, items: [...getMessages?.items] });
    }
  }, [getMessages, scrollRef.current]);
  const fetchNewData = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }

    dispatch(
      RequestAppAction.fetchGroupMessages({
        id: didId ?? did,
        groupId: groupId ?? selectedGroup?.id,
        meta: PAGINATION,
        cbSuccess: () => {
          setPagination((pre: any) => ({
            ...pre,
            page: PAGINATION.page + 1,
          }));
          dispatch(
            RequestAppAction.fetchGroupList({
              id: didId,
              meta: "",
              cbSuccess: () => {
                setPagination((pre: any) => ({
                  ...pre,
                  page: PAGINATION.page + 1,
                }));
              },
              cbFailure: (e: string) => {
                notification.error({ message: e });
              },
            })
          );
        },
        cbFailure: (e: string) => {
          notification.error({ message: e });
        },
      })
    );
  };

  useEffect(() => {
    const listInnerElement: any = scrollRef?.current;

    if (listInnerElement) {
      listInnerElement.addEventListener("scroll", onScroll);

      return () => {
        listInnerElement.removeEventListener("scroll", onScroll);
      };
    }
  }, [scrollRef.current?.scrollHeight, getMessages]);

  useEffect(() => {
    return () => {
      setPagination((pre: any) => ({
        ...pre,
        page: PAGINATION.page + 1,
      }));
    };
  }, []);

  const onSave = async (values: any, id: any) => {
    try {
      await form.validateFields();
      const data = {
        content: values.content?.trim(),
        title: values.title?.trim(),
      };
      dispatch(
        RequestAppAction.postTemplate({
          data: data,
          id: id,
          cbSuccess: () => {
            notification.success({
              message: t("notification.saveTemplateSuccess"),
            });
            fetchTemplateData();
            templateModalRef.current?.closeModal();
          },
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
    } catch (errorInfo: any) {
      notification.error({ message: errorInfo });
    }
  };
  const sendMessage = () => {
    let data: any = {
      content: inputValue?.trim(),
      units: units,
    };

    if (attachments.length > 0) {
      data["fileLocations"] = attachments;
    }

    dispatch(
      RequestAppAction.postGroupMessage({
        id: did,
        groupId: selectedGroup?.id,
        data: data,
        cbSuccess: (res: any) => {
          setInputValue("");
          setAttachments([]);
          if (res?.data?.message) {
            notification.warning({ message: res?.data?.message });
          }
          setMessages((pre: any) => ({
            ...pre,
            items: [res.data, ...messages?.items],
          }));
        },
        cbFailure: (e: string) => {
          notification.error({ message: e });
        },
      })
    );
  };

  const fetchConversation = (res: { groupId: string }) => {
    if (res?.groupId === groupId) {
      fetchNewData();
    }
  };

  useEffect(() => {
    const charactersLength = inputValue.length;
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
  }, [inputValue, attachments]);

  useEffect(() => {
    if (did && selectedGroup) {
      fetchNewData();
    } else {
      setMessages(null);
    }
  }, [selectedGroup]);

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

  const handleCreateGroup = () => {
    form
      .validateFields()
      .then((res) => {
        const data = {
          name: res.groupName,
          phoneNumber: selectedItems,
        };
        dispatch(
          RequestAppAction.createGroup({
            id: did,
            groupId: selectedGroup?.id,
            data: data,
            cbSuccess: () => {
              setIsContactGroupModal(false);
              setFirstLoad(true);

              notification.success({ message: t("notification.success") });
              dispatch(
                RequestAppAction.fetchGroupList({
                  id: did,
                  groupId: selectedGroup?.id,
                  meta: PAGINATION,
                })
              );
            },
          })
        );
      })
      .catch(() => {
        return;
      });
  };

  const openContactGroupModal = () => {
    setIsContactGroupModal(true);
  };
  const handleCloseContactGroup = () => {
    setIsContactGroupModal(false);
  };

  const handleSelectChange = (value: any) => {
    setSelectedItems(value);
  };

  const fetchContacts = async (text: string) => {
    dispatch(
      RequestAppAction.fetchContacts({
        id: did,
        meta: { ...PAGINATION, search: text },
        cbFailure: (e: string) => {
          notification.error({ message: e });
        },
      })
    );
  };

  const debounceFetch = async (text: string) => {
    let debounceTimeout: string | number | NodeJS.Timeout | undefined;
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(async () => {
      await fetchContacts(text);
    }, 200);
  };

  const handleSearch = async (text: any) => {
    await debounceFetch(text);
  };

  useEffect(() => {
    if (isContactGroupModal) {
      form.resetFields();
      setSelectedItems([]);
    }
  }, [isContactGroupModal]);

  useEffect(() => {
    setAttachments([]);
  }, [groupId]);

  return (
    <Layout
      className="converstion-page"
      style={{ background: Colors.reciverBg }}
    >
      <Sider width={450} style={{ background: Colors.BgListing }}>
        <ListingGroups
          fetchConversation={fetchConversation}
          selectIdCb={(res: any) => {
            groupId = res;
          }}
          firstLoad={firstLoad}
          setFirstLoad={setFirstLoad}
          openContactGroupModal={openContactGroupModal}
        />
      </Sider>
      <Content className="converstion-content">
        <Header className="bg-primary">
          <Row>
            <Col
              span={21}
              className="d-flex align-items-center justify-content-start"
            >
              <div
                style={{
                  paddingRight: "2rem",
                }}
              >
                <Avatar
                  size={40}
                  icon={
                    selectedGroup?.name ? (
                      selectedGroup?.name?.charAt(0).toUpperCase()
                    ) : (
                      <ProfileOutlined />
                    )
                  }
                  style={{
                    background: Colors.IconBackground,
                    color: Colors.IconColor,
                  }}
                />
              </div>
              <div>
                <Title
                  style={{ marginTop: "0.5rem" }}
                  className="font-size-16 text-white text-center"
                >
                  {selectedGroup?.name}
                </Title>
              </div>
            </Col>
            <Col
              span={3}
              className="text-right align-items-center justify-content-evenly d-flex"
            >
              <Button
                onClick={() => {
                  if (selectedGroup) {
                    eidtModalRef.current?.openModal();
                  }
                }}
                icon={<EditOutlined />}
                style={{ borderRadius: 50 }}
              />
              <Button
                onClick={() => {
                  if (selectedGroup) {
                    dispatch(
                      RequestAppAction.downloadGroupMessages({
                        did: did,
                        groupId: selectedGroup?.id,
                        cbSuccess: (blob: any) => {
                          const url = window.URL.createObjectURL(
                            new Blob([blob.data])
                          );
                          const link = document.createElement("a");
                          link.href = url;
                          link.setAttribute(
                            "download",
                            `Export_${
                              selectedGroup.name
                            }_${new Date().getTime()}.csv`
                          );

                          document.body.appendChild(link);

                          link.click();
                          if (link.parentNode) {
                            link.parentNode.removeChild(link);
                          }
                        },
                        cbFailure: (e: string) => {
                          notification.error({ message: e });
                        },
                      })
                    );
                  }
                }}
                icon={<SaveOutlined />}
                style={{ borderRadius: 50 }}
              />
            </Col>
          </Row>
        </Header>
        <Content>
          <input
            ref={uploadFileRef}
            onChange={(e) => {
              const value = e.target.value.toLowerCase();

              if (
                value.endsWith(".png") ||
                value.endsWith(".jpg") ||
                value.endsWith(".svg") ||
                value.endsWith(".webp") ||
                value.endsWith(".jpeg") ||
                value.endsWith(".jpe") ||
                value.endsWith(".jif") ||
                value.endsWith(".jfif") ||
                value.endsWith(".jfi") ||
                value.endsWith(".svgz")
              ) {
                upload(e);
              } else {
                notification.error({ message: t("common.fileNotSupported") });
              }
            }}
            style={{ display: "none" }}
            type="file"
            multiple
          />
          <Spin spinning={loading || isUploading}>
            <div ref={scrollRef} className="message-box pt-3">
              {messages?.items &&
                messages?.items?.map((message: any, index: number) => (
                  <div
                    key={index}
                    style={{
                      padding: "0.5rem 3.75rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: !message?.contacts ? "end" : "start",
                    }}
                  >
                    <div
                      style={{
                        background: !message?.contacts
                          ? Colors.senderBg
                          : Colors.reciverBg,
                      }}
                      className="message"
                    >
                      {message?.fileLocations &&
                        message?.fileLocations?.map(
                          (i: string, index: number) => {
                            if (
                              i?.endsWith(".png") ||
                              i?.endsWith(".jpg") ||
                              i?.endsWith(".svg") ||
                              i?.endsWith(".webp") ||
                              i?.endsWith(".jpeg") ||
                              i?.endsWith(".jpe") ||
                              i?.endsWith(".jif") ||
                              i?.endsWith(".jfif") ||
                              i?.endsWith(".jfi") ||
                              i?.endsWith(".svgz")
                            ) {
                              return (
                                <div key={index} style={{ margin: "0.1rem" }}>
                                  <Col span={2}>
                                    <img
                                      key={Math.random()}
                                      onClick={() => {
                                        window.open(i, "_blank");
                                      }}
                                      style={{
                                        height: "5rem",
                                        cursor: "pointer",
                                        maxWidth: "10rem",
                                      }}
                                      src={i}
                                    />
                                  </Col>
                                </div>
                              );
                            } else {
                              return (
                                <div
                                  onClick={() => {
                                    window.open(i, "_blank");
                                  }}
                                  style={{ cursor: "pointer" }}
                                >
                                  <Col span={2}>
                                    <FileZipOutlined
                                      style={{
                                        fontSize: "5rem",
                                        color: Colors.Gray,
                                      }}
                                    />
                                  </Col>
                                </div>
                              );
                            }
                          }
                        )}
                      <p className="message-text">{message?.content}</p>
                      <p className="message-meta">
                        <span style={{ marginRight: "0px" }}>
                          {message?.createdAt?.split("T")[0]}{" "}
                          {message?.createdAt &&
                            formattedTime(message?.createdAt)}{" "}
                        </span>
                      </p>
                      {message?.contacts ? (
                        <p className="message-meta">
                          from:{" "}
                          {capitalize(message?.contacts?.firstName) ||
                            message?.contacts?.phoneNumber}
                        </p>
                      ) : (
                        <p className="message-meta">
                          {message?.username ? message?.username : ""}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </Spin>
          {(!messages?.items || messages?.items?.length === 0) && (
            <Row style={{ background: Colors.Secondary }}>
              <Space className="w-100 d-flex align-items-center justify-content-center">
                <Title
                  style={{
                    textAlign: "center",
                    color: Colors.white,
                    fontSize: "small",
                  }}
                >
                  {t("common.startMessage")}
                </Title>
              </Space>
            </Row>
          )}
          <Row className="message-footer ">
            <Col span={22}>
              <Row>
                <Col
                  style={{
                    display: "flex",
                    paddingBottom: "0.5rem",
                  }}
                  span={11}
                >
                  {attachments.map((i: string, ind: number) => (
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
                <Col
                  span={9}
                  style={{
                    display: "flex",
                    justifyContent: "end",
                    marginBottom: "0.5rem",
                  }}
                  className="counter-text font-size-14"
                >
                  <div>
                    {t("sideBar.chars")} {characters}/160
                  </div>
                  <div style={{ marginRight: "0.8rem" }} className="pl-5">
                    {t("sideBar.msgUnits")} {units}/10
                  </div>
                </Col>
              </Row>
            </Col>
            <Col span={18} className="d-flex align-items-center">
              <TextArea
                value={inputValue}
                onKeyDown={(e) => {
                  if (selectedGroup) {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      if (
                        inputValue.trim().length > 0 ||
                        attachments.length > 0
                      ) {
                        sendMessage();
                      }
                    }
                  }
                }}
                style={{ resize: "none" }}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={t("placeholder.typeYourMsg")}
              />
              <Button
                disabled={
                  inputValue.trim().length < 1 && attachments.length < 1
                }
                onClick={() => {
                  if (selectedGroup) {
                    if (
                      inputValue.trim().length > 0 ||
                      attachments.length > 0
                    ) {
                      sendMessage();
                    }
                  }
                }}
                icon={
                  <SendOutlined
                    style={{
                      color:
                        inputValue.trim().length > 0 || attachments.length > 0
                          ? Colors.DarkCharcoal
                          : Colors.TitleGray,
                      fontSize: "1.6rem",
                    }}
                  />
                }
                style={{
                  marginLeft: "-3.2rem",
                  borderWidth: 0,
                  background: "transparent",
                }}
              />
            </Col>
            <Col
              span={6}
              className="d-flex align-items-center justify-content-evenly"
            >
              <Button
                onClick={() => uploadFileRef.current.click()}
                icon={
                  <Tooltip title={t("tootlTip.attachFile")}>
                    <PaperClipOutlined />
                  </Tooltip>
                }
              />
              <Dropdown overlay={menu} placement="topRight" arrow>
                <Button
                  style={{ background: Colors.white }}
                  icon={<ProfileOutlined />}
                />
              </Dropdown>
            </Col>
          </Row>
        </Content>
        <EditGroupModal ref={eidtModalRef} />
        <Modal
          centered
          closable
          destroyOnClose
          open={isContactGroupModal}
          onCancel={handleCloseContactGroup}
          title={
            <Title className="font-size-24 font-weight-500">
              {t("modalHeading.newGroup")}
            </Title>
          }
          className="add-group-modal"
          footer={[
            <div className="text-center">
              <Button key="submit" type="primary" onClick={handleCreateGroup}>
                Create group
              </Button>
            </div>,
          ]}
        >
          {" "}
          <Form name="createGroup" form={form}>
            <Flex vertical gap={10} style={{ padding: "1.3rem 0rem" }}>
              <Space direction="vertical" className="pb-5">
                <label
                  className="font-size-16 font-weight-400"
                  style={{ color: Colors.Label }}
                >
                  {t("fields.groupName")}
                </label>
                <Form.Item
                  rules={[
                    {
                      required: true,
                      message: t("fields.nameError"),
                    },
                  ]}
                  name={"groupName"}
                >
                  <Input placeholder="..." />
                </Form.Item>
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
                    mode="multiple"
                    size="large"
                    style={{ width: "100%" }}
                    placeholder="Please select"
                    onSearch={handleSearch}
                    options={options}
                    filterOption={false}
                    onChange={(e) => {
                      handleSelectChange(e);
                    }}
                    loading={loading}
                    suffixIcon={<SearchOutlined />}
                  />
                </Form.Item>
              </Space>
              <Space direction="vertical" style={{ height: "8rem" }}>
                <label
                  className="font-size-16 font-weight-400"
                  style={{ color: Colors.Label }}
                >
                  {t("fields.selectedContacts")}(0)
                </label>
                <Space wrap>
                  {selectedItems?.map((i) => (
                    <Tag className="tag" closable>
                      {i}
                    </Tag>
                  ))}
                </Space>
              </Space>
            </Flex>
          </Form>
        </Modal>
        <AddTemplateModal
          isEdit={false}
          ref={templateModalRef}
          dId={did}
          form={form}
          onSave={onSave}
          onUpdate={() => {}}
        />
      </Content>
    </Layout>
  );
};

export default GroupConverstion;
