import {
  DeleteOutlined,
  EditOutlined,
  ExclamationCircleOutlined,
  MessageOutlined,
  PlusOutlined,
  SearchOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button,
  Card,
  Col,
  Flex,
  Form,
  Input,
  Layout,
  Modal,
  Row,
  Select,
  SelectProps,
  Space,
  Spin,
  Switch,
  Tag,
  Typography,
  notification,
} from "antd";
import { useForm } from "antd/es/form/Form";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import EditGroupModal from "src/components/group-name-modal";
import ListingGroups from "src/components/listing-groups";
import { PAGINATION, PhoneNumberRegex } from "src/constants/common";
import { getContactData } from "src/store/selectors/features/contacts";
import { getConversationByIdData } from "src/store/selectors/features/conversationByid";
import { getConversationsData } from "src/store/selectors/features/conversations";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import {
  getGroupsContactData,
  getGroupsContactLoading,
} from "src/store/selectors/features/groupContactLIst";
import { getCurrentGroup } from "src/store/selectors/features/selectedGroup";
import RequestAppAction from "src/store/slices/appActions";
import { selectGroup } from "src/store/slices/features/selectedGroup";
import Colors from "src/themes/colors";
import "./groupContact.scss";
const { Sider, Content } = Layout;
const { Title, Text } = Typography;

const GroupContacts = () => {
  const getMessages: any = useSelector(getConversationByIdData);
  const initialConversation: any = useSelector(getConversationsData);
  const { t } = useTranslation();
  const [modalDelete, contextHolderDelete] = Modal.useModal();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [scrollFetch, setScrollFetch] = useState(false);
  const [items, setItems] = useState<any>(null);
  const [isContactGroupModal, setIsContactGroupModal] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const selectedGroup: any = useSelector(getCurrentGroup);
  const isLoading = useSelector(getGroupsContactLoading);
  const did = useSelector(getCurrentDidId);
  const [pagination, setPagination] = useState(PAGINATION);
  const [loading, setLoading] = useState(false);
  const groupContacts: any = useSelector(getGroupsContactData);
  const contacts: any = useSelector(getContactData);
  const dispatch = useDispatch();
  const eidtModalRef = useRef<any>(null);
  const ref = useRef<any>(null);
  const [form] = useForm();
  const [firstLoad, setFirstLoad] = useState(true);
  const navigate = useNavigate();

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

  const handleSelectChange = (value: any) => {
    setSelectedItems(value);
  };
  const handleAddToGroup = () => {
    const data = {
      phoneNumber: selectedItems,
    };

    form
      .validateFields()
      .then(() => {
        dispatch(
          RequestAppAction.addGroupContacts({
            id: did,
            groupId: selectedGroup?.id,
            data: data,
            cbSuccess: () => {
              setIsModalVisible(false);
              notification.success({ message: t("notification.success") });
              dispatch(
                RequestAppAction.fetchGroupContacts({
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
  const showModal = () => {
    setIsModalVisible(true);
  };
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  useEffect(() => {
    if (did) {
      dispatch(
        RequestAppAction.fetchContacts({
          id: did,
          meta: PAGINATION,
          cbFailure: (e: string) => {
            notification.error({ message: e });
          },
        })
      );
    }
  }, [did]);

  useEffect(() => {
    setSelectedItems([]);
    form.resetFields();
  }, [isModalVisible, isContactGroupModal]);
  const openContactGroupModal = () => {
    setIsContactGroupModal(true);
  };
  const handleCloseContactGroup = () => {
    setIsContactGroupModal(false);
  };
  useEffect(() => {
    if (initialConversation) {
      const res = initialConversation?.items.filter((item1: any) =>
        getMessages?.items?.some(
          (item2: any) => item2?.contactId === item1?.contactId
        )
      );
    }
  }, [initialConversation, getMessages]);

  useEffect(() => {
    if (isContactGroupModal) {
      form.resetFields();
    }
  }, [isContactGroupModal]);

  const del = (i: any) => {
    modalDelete.confirm({
      centered: true,
      title: t("modal.deleteGroupContacts"),
      icon: <ExclamationCircleOutlined />,
      content: (
        <div>
          <div className="d-flex justify-content-between align-items-center pt-3 pb-3">
            <p>{t("sideBar.sendBackupToAdminEmail")}</p>
            <div>
              <Switch
                checkedChildren={t("switch.on")}
                unCheckedChildren={t("switch.off")}
              />
            </div>
          </div>
          <div className="d-flex justify-content-between align-items-center pb-3"></div>
        </div>
      ),
      okText: t("button.delete"),
      cancelText: t("button.cancel"),
      style: { borderRadius: 10 },
      width: "500px",
      onOk: () => {
        dispatch(
          RequestAppAction.deleteGroupContact({
            id: did,
            groupId: selectedGroup?.id,
            contactId: i?.id,
            cbSuccess: () => {
              fetchNewData();
              notification.success({ message: t("notification.success") });
            },
            cbFailure: (e: string) => {
              notification.error({ message: e });
            },
          })
        );
      },
    });
  };

  useEffect(() => {
    if (groupContacts && !scrollFetch) {
      setItems(groupContacts);
    }
  }, [groupContacts, selectedGroup]);

  const fetchNewData = () => {
    dispatch(
      RequestAppAction.fetchGroupContacts({
        id: did,
        meta: PAGINATION,
        groupId: selectedGroup?.id,
        cbSuccess: () => {
          setPagination((pre: any) => ({
            ...pre,
            page: 2,
          }));
        },
        cbFailure: () => {},
      })
    );
  };

  useEffect(() => {
    if (did && selectedGroup) {
      fetchNewData();
    } else {
      setItems(null);
      dispatch(selectGroup(null));
    }
  }, [did, selectedGroup]);

  useEffect(() => {
    if (scrollFetch) {
      const handleRequest = setTimeout(() => {
        dispatch(
          RequestAppAction.fetchGroupContacts({
            id: did,
            meta: pagination,
            groupId: selectedGroup?.id,
            cbSuccess: (data: any) => {
              setItems((pre: any) => ({
                ...pre,
                items: [...items.items, ...data?.data?.items],
              }));
              setScrollFetch(false);
              setPagination((pre: any) => ({
                ...pre,
                page: pagination.page + 1,
              }));
            },
            cbFailure: (e: string) => {
              setScrollFetch(false);
              notification.error({ message: e });
            },
          })
        );
      }, 800);

      return () => {
        clearTimeout(handleRequest);
      };
    }
  }, [scrollFetch]);

  const onScroll = () => {
    if (ref.current) {
      const { scrollTop, scrollHeight, clientHeight } = ref.current;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;

      if (isNearBottom) {
        if (pagination.page <= groupContacts?.meta?.totalPages) {
          setScrollFetch(true);
        }
      }
    }
  };

  useEffect(() => {
    const listInnerElement: any = ref?.current;

    if (listInnerElement) {
      listInnerElement.addEventListener("scroll", onScroll);

      return () => {
        listInnerElement.removeEventListener("scroll", onScroll);
      };
    }
  }, [groupContacts, pagination.page, selectedGroup]);

  const fetchContacts = async (text: string) => {
    try {
      setLoading(true);
      dispatch(
        RequestAppAction.fetchContacts({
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

  const handleCreateGroup = () => {
    form
      .validateFields()
      .then((res) => {
        const data = {
          name: res.groupName?.trim(),
          phoneNumber: selectedItems,
        };
        dispatch(
          RequestAppAction.createGroup({
            id: did,
            groupId: selectedGroup?.id,
            data: data,
            cbSuccess: () => {
              setFirstLoad(true);
              setIsContactGroupModal(false);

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

  return (
    <>
      <Layout
        className="groupContact-page"
        style={{ background: Colors.reciverBg }}
      >
        <Sider width={450} style={{ background: Colors.BgListing }}>
          <ListingGroups
            firstLoad={firstLoad}
            setFirstLoad={setFirstLoad}
            openContactGroupModal={openContactGroupModal}
          />
        </Sider>
        <Content className="groupContact-content">
          <Row className="bg-primary header">
            <Col span={5}></Col>
            <Col
              span={14}
              className="d-flex align-items-center justify-content-center"
            >
              <Avatar
                size={60}
                icon={
                  selectedGroup?.name ? (
                    selectedGroup?.name.charAt(0).toUpperCase()
                  ) : (
                    <TeamOutlined />
                  )
                }
                style={{
                  background: Colors.IconBackground,
                  color: Colors.IconColor,
                  minWidth: "3.75rem",
                }}
              />
              <div className="text-center pl-5">
                <Title className="font-size-18 font-weight-600 text-white ">
                  {selectedGroup?.name}
                </Title>
              </div>
            </Col>
            <Col
              span={5}
              className="text-right"
              onClick={() => {
                selectedGroup && eidtModalRef.current?.openModal();
              }}
            >
              <Button icon={<EditOutlined />} style={{ borderRadius: 50 }} />
            </Col>
          </Row>
          <Content style={{ height: "90" }}>
            <Row
              gutter={16}
              className="d-flex align-items-center justify-content-center"
              style={{ padding: "6rem 0rem 2rem 0rem", margin: "0rem" }}
            >
              <Col
                ref={ref}
                style={{
                  height: "15rem",
                  overflowY: "auto",
                  paddingBottom: "1rem",
                }}
                span={16}
              >
                {items?.items &&
                  items?.items?.map((item: any, index: number) => (
                    <Card
                      key={index}
                      style={{ border: "1px solid lightgray", marginBottom: 3 }}
                      bordered={true}
                    >
                      <Row className="d-flex align-items-center">
                        <Col span={4}>
                          <Avatar
                            size={40}
                            icon={
                              item?.firstName ? (
                                item?.firstName.charAt(0).toUpperCase()
                              ) : (
                                <UserOutlined />
                              )
                            }
                            style={{
                              background: Colors.IconBackground,
                              color: Colors.IconColor,
                            }}
                          />
                        </Col>
                        <Col span={16} className="text-center">
                          <Text>
                            <span className="font-size-16 font-weight-600 pl-5">
                              {item?.firstName || item?.phoneNumber}
                              <span className="font-size-12 font-weight-300 pl-4">
                                {item?.lastName}
                              </span>
                            </span>
                            <br />
                            <span className="font-size-12 font-weight-600">
                              {item?.firstName && item?.phoneNumber}
                            </span>
                          </Text>
                        </Col>
                        <Col span={4} className="text-right">
                          <Button
                            icon={<DeleteOutlined />}
                            style={{ borderRadius: 50 }}
                            onClick={() => del(item)}
                          />
                        </Col>
                      </Row>
                    </Card>
                  ))}
                {isLoading && <Spin style={{ marginTop: "1rem" }}> </Spin>}
              </Col>
            </Row>
            <Row className="d-flex align-items-center justify-content-center pt-5">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={showModal}
              >
                {" "}
                {t("button.addContactToThisGroup")}{" "}
              </Button>
            </Row>
            <Space
              style={{
                width: "100%",
                padding: "1rem",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
              align="center"
            >
              <Button
                className="d-flex align-items-center justify-content-center"
                icon={<MessageOutlined />}
                onClick={() => {
                  navigate("/group-conversation", { state: selectedGroup });
                }}
                style={{ borderRadius: 100 }}
              />
            </Space>
          </Content>
        </Content>
      </Layout>
      <div>{contextHolderDelete}</div>

      {/* add contact to group modal */}

      <Modal
        centered
        closable
        open={isModalVisible}
        onCancel={handleCancel}
        destroyOnClose
        title={
          <Title className="font-size-24 font-weight-500">
            {" "}
            {t("modalHeading.addContactToYourGroup")}{" "}
          </Title>
        }
        className="add-group-modal"
        footer={[
          <div className="text-center">
            <Button key="submit" type="primary" onClick={handleAddToGroup}>
              {t("button.addToGroup")}
            </Button>
          </div>,
        ]}
      >
        <Form name="addContact" form={form}>
          <Flex vertical gap={10} style={{ padding: "1.3rem 0rem" }}>
            <Space direction="vertical" className="pb-5">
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
                  filterOption={false}
                  options={options}
                  onChange={(e) => {
                    handleSelectChange(e);
                  }}
                  loading={loading}
                  suffixIcon={<SearchOutlined />}
                />
              </Form.Item>
            </Space>
            <Space direction="vertical" style={{ height: "12rem" }}>
              <label
                className="font-size-16 font-weight-400"
                style={{ color: Colors.Label }}
              >
                {t("fields.selectedContacts")} {`(${selectedItems.length})`}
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

      {/* add group to contact-group */}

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
      <EditGroupModal ref={eidtModalRef} />
    </>
  );
};

export default GroupContacts;
