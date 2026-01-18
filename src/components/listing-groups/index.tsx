import {
  CloseOutlined,
  DeleteOutlined,
  EditOutlined,
  EllipsisOutlined,
  ExclamationCircleOutlined,
  PlusSquareOutlined,
} from "@ant-design/icons";
import {
  Avatar,
  Button as Btn,
  Button,
  Checkbox,
  Col,
  Divider,
  Input,
  Modal,
  Row,
  Space,
  Spin,
  Switch,
  Tag,
  Tooltip,
  Typography,
  notification,
} from "antd";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { io } from "socket.io-client";
import { PAGINATION } from "src/constants/common";
import { formattedTime } from "src/constants/functions";
import { LocalStorageService } from "src/services/local-storage";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import { getGroupsData } from "src/store/selectors/features/groupList";
import { getCurrentGroup } from "src/store/selectors/features/selectedGroup";
import { getBaseUrl } from "src/store/selectors/features/user";
import RequestAppAction from "src/store/slices/appActions";
import { clearGroupMessages } from "src/store/slices/features/groupMessages";
import { selectGroup } from "src/store/slices/features/selectedGroup";
import Colors from "src/themes/colors";
import EditGroupModal from "../group-name-modal";
import "./index.scss";
interface modalProps {
  openModal: (text: string) => void;
  closeModal: () => void;
}

const localStorageService = new LocalStorageService();

interface props {
  openContactGroupModal?: () => void;
  selectIdCb?: any;
  fetchConversation?: any;
  firstLoad: boolean;
  setFirstLoad: (val: boolean) => void;
}

let groupArr: any;
let didId: any;
let groupId: any;

const ListingGroups = ({
  openContactGroupModal,
  selectIdCb,
  fetchConversation,
  firstLoad,
  setFirstLoad,
}: props) => {
  const { Text } = Typography;
  const [modalDele, contextHolderDel] = Modal.useModal();
  const scrollRef = useRef(null);
  const groups: any = useSelector(getGroupsData);
  const selectedGroup: any = useSelector(getCurrentGroup);
  const [isSending, setIsSending] = useState(true);
  const [pagination, setPagination] = useState(PAGINATION);
  const [backUp, setBackUp] = useState(false);
  const did = useSelector(getCurrentDidId);
  const [scrollFetch, setScrollFetch] = useState(false);
  const [allGroups, setAllGroups] = useState<any>(null);
  const [selectAll, setSelectAll] = useState(false);
  const [search, setSearch] = useState("");
  const { t } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch();
  const [showUnreadMessages, setShowUnreadMessages] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [fetchingData, setFetchingData] = useState(true);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const baseUrl = useSelector(getBaseUrl);
  const [deleteGroup, setDeleteGroup] = useState<{ id: string } | null>(null);
  const [selectedBulkGroups, setSelectedBulkGroups] = useState<any>([]);
  const [BulkDelete, setBulkDelete] = useState(false);
  const editModalRef = useRef<any>(null);
  const [edit, setEdit] = useState(null);

  groupId = selectedGroup?.id;

  const toggleFourthColumn = (itemId: number) => {
    setSelectedItemId((prevId) => (prevId === itemId ? null : itemId));
  };

  const dele = (i: any) => {
    modalDele.confirm({
      centered: true,
      title: t("modal.confrimGroupDelete"),
      icon: <ExclamationCircleOutlined />,
      content: (
        <div>
          <div className="d-flex justify-content-between align-items-center pt-3 pb-3">
            <p>{t("sideBar.sendBackupToAdminEmail")}</p>
            <div>
              <Switch
                onChange={(e) => {
                  setBackUp(e);
                }}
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
        setDeleteGroup(i);
      },
    });
  };

  useEffect(() => {
    if (deleteGroup) {
      dispatch(
        RequestAppAction.deleteGroup({
          id: did,
          groupId: deleteGroup?.id,
          meta: backUp ? { backup: backUp } : "",
          cbSuccess: () => {
            notification.success({ message: t("notification.success") });
            setBackUp(false);
            setIsSending(true);
            fetchNewData();
            setDeleteGroup(null);
            setFirstLoad(true);
            setAllGroups((pre: any) => ({
              ...pre,
              items: [
                ...allGroups.items?.filter(
                  (item: { id: string }) => item.id !== deleteGroup?.id
                ),
              ],
            }));
          },
          cbFailure: (e: string) => {
            setBackUp(false);
            setDeleteGroup(null);
            notification.error({ message: e });
          },
        })
      );
    }
  }, [deleteGroup, backUp]);

  useEffect(() => {
    if (groups && !scrollFetch) {
      setAllGroups({
        ...groups,
        items: groups?.items.filter((i: any) => !i?.Messages[0]?.deletedAt),
      });
    }
  }, [groups]);

  const onSelectGroup = (element: any) => {
    dispatch(selectGroup(element));
    if (selectIdCb) {
      selectIdCb(element);
    }
  };

  groupArr = allGroups;
  didId = did;

  const fetchNewData = () => {
    const meta: any = { ...PAGINATION };
    if (showUnreadMessages) {
      meta["unread"] = true;
    }

    dispatch(
      RequestAppAction.fetchGroupList({
        id: didId,
        meta: meta,
        cbSuccess: () => {
          setPagination((pre: any) => ({
            ...pre,
            page: PAGINATION.page + 1,
          }));
          setFetchingData(false);
        },
        cbFailure: (e: string) => {
          notification.error({ message: e });
          setFetchingData(false);
        },
      })
    );
  };

  useEffect(() => {
    if (did) {
      fetchNewData();
      setIsSending(true);
    }
  }, [did]);

  useEffect(() => {
    if (scrollFetch) {
      const meta: any = { ...pagination };
      if (showUnreadMessages) {
        meta["unread"] = true;
      }

      dispatch(
        RequestAppAction.fetchGroupList({
          id: did,
          meta: meta,
          cbSuccess: (data: any) => {
            setAllGroups((pre: any) => ({
              ...pre,
              items: [...allGroups.items, ...data?.data?.items],
            }));
            setFetchingData(false);
            setScrollFetch(false);
            setPagination((pre: any) => ({
              ...pre,
              page: pagination.page + 1,
            }));
          },
          cbFailure: (e: string) => {
            setScrollFetch(false);
            setFetchingData(false);
            notification.error({ message: e });
          },
        })
      );
    }
  }, [scrollFetch]);

  const onScroll = () => {
    if (scrollRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 10;

      if (isNearBottom) {
        if (pagination.page <= allGroups?.meta?.totalPages) {
          setScrollFetch(true);
        }
      }
    }
  };

  useEffect(() => {
    return () => {
      setPagination((pre: any) => ({
        ...pre,
        page: PAGINATION.page + 1,
      }));
    };
  }, []);

  const getToken = async () => {
    const token = await localStorageService.fetch("authToken");

    if (token) {
      setToken(token);
    }
  };

  useEffect(() => {
    getToken();

    return () => {
      setToken("");
    };
  }, []);

  useEffect(() => {
    if (token) {
      const socket = io(`${baseUrl}events?Authorization=Bearer ${token}`, {
        transports: ["websocket"],
      });

      socket.on("newMessage", (res) => {
        if (res) {
          if (groupArr?.items?.some((i: any) => i?.id === res?.groupId)) {
            if (res?.groupId === groupId) {
              fetchConversation(res);
            } else {
              fetchNewData();
            }
          }
        }
      });

      return () => {
        socket.off();
      };
    }
  }, [token]);

  useEffect(() => {
    const listInnerElement: any = scrollRef?.current;

    if (listInnerElement) {
      listInnerElement.addEventListener("scroll", onScroll);

      return () => {
        listInnerElement.removeEventListener("scroll", onScroll);
      };
    }
  }, [groups, pagination.page, allGroups]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (did) {
        const meta: any = { ...PAGINATION };
        if (showUnreadMessages) {
          meta["unread"] = true;
        }

        if (search.length > 0) {
          meta["search"] = search;
        }

        dispatch(
          RequestAppAction.fetchGroupList({
            id: did,
            meta: meta,
            cbSuccess: () => {
              setPagination((pre: any) => ({
                ...pre,
                page: PAGINATION.page + 1,
              }));
              setFetchingData(false);
            },
            cbFailure: (e: string) => {
              notification.error({ message: e });
              setFetchingData(false);
            },
          })
        );
      }
    }, 1000);

    return () => {
      clearTimeout(handler);
    };
  }, [search]);

  useEffect(() => {
    if (allGroups && isSending && !location?.state) {
      if (firstLoad) {
        dispatch(selectGroup(allGroups?.items[0]));
      }
      if (allGroups?.items.length > 0) {
        if (selectIdCb) {
          selectIdCb(allGroups?.items[0]);
        }
        dispatch(selectGroup(allGroups?.items[0]));
      } else {
        if (selectIdCb) {
          selectIdCb(null);
        }
        dispatch(selectGroup(null));
      }
      setIsSending(false);
      setFirstLoad(false);
    }
  }, [allGroups]);

  function onCLickRow(i: any) {
    setSelectedItemId(null);
    if (window.location.pathname === "/group-conversation") {
      onSelectGroup(i);
    } else {
      onSelectGroup(i);
    }
  }

  useEffect(() => {
    if (
      selectedBulkGroups.length === allGroups?.items?.length &&
      allGroups?.items?.length > 0
    ) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  }, [selectedBulkGroups, allGroups?.items]);

  const deleteAll = () => {
    modalDele.confirm({
      centered: true,
      title: t("modal.confirmDeleteAllContacts"),
      icon: <ExclamationCircleOutlined />,
      content: (
        <div>
          <div className="d-flex justify-content-between align-items-center pt-3 pb-3">
            <p>{t("sideBar.sendBackupToEmail")}</p>
            <div>
              <Switch
                onChange={(e) => {
                  setBackUp(e);
                }}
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
      onOk: () => {
        setBulkDelete(true);
      },
    });
  };

  useEffect(() => {
    if (BulkDelete) {
      dispatch(
        RequestAppAction.bulkDeleteGroup({
          id: did,
          data: { groupId: selectedBulkGroups },
          meta: backUp ? { backup: backUp } : "",
          cbSuccess: (res: any) => {
            setSelectedBulkGroups([]);
            setBulkDelete(false);
            setIsSending(true);
            setFirstLoad(true);
            notification.success({ message: res?.data?.message });
            fetchNewData();
          },
          cbFailure: (e: string) => {
            setBulkDelete(false);
            notification.error({ message: e });
          },
        })
      );
    }
  }, [BulkDelete, backUp]);

  useEffect(() => {
    if (!selectedGroup) {
      dispatch(clearGroupMessages());
    }
  }, [selectedGroup]);

  return (
    <div style={{ height: "81vh", position: "relative" }}>
      <Space
        direction="vertical"
        style={{ height: 140, background: "#F7941D" }}
        className="header_title_wrapper"
      >
        <div className="d-flex align-items-center justify-content-between pl-5 pr-5">
          <Text
            style={{ marginBottom: "-0.45rem" }}
            className="header_title font-size-14"
          >
            {t("sideBar.groups")}
          </Text>
          <Col
            style={{ marginBottom: "-0.6rem" }}
            className="d-flex align-items-center justify-content-evenly"
          >
            <Tooltip title={t("message.sendNewMessage")}>
              <Button
                className="d-flex align-items-center justify-content-center"
                size="small"
                onClick={() => openContactGroupModal && openContactGroupModal()}
                icon={<PlusSquareOutlined />}
                style={{
                  borderRadius: 50,
                  padding: "0.8rem",
                }}
              />
            </Tooltip>
          </Col>
        </div>

        <div className="d-flex align-items-center justify-content-evenly">
          <Text className="text-white font-size-12 font-weight-300 ">
            {groups?.meta?.totalCount} {t("sideBar.conversations")}
          </Text>
          <Text className="text-white font-size-12 font-weight-300">
            {allGroups?.meta?.totalUnread ?? 0} {t("sideBar.newMessages")}
          </Text>
        </div>
        <div className="search-container">
          <Input
            onChange={(e) => {
              setSearch(e.target.value.trim());
            }}
            placeholder={t("placeholder.searchHere")}
            style={{ borderRadius: "8px", background: "light" }}
            value={search}
            suffix={
              search?.length > 0 ? (
                <CloseOutlined
                  onClick={() => {
                    setSearch("");
                  }}
                  style={{ cursor: "pointer", color: "rgba(0,0,0,.45)" }}
                />
              ) : (
                <></>
              )
            }
          />
        </div>
        <div className="d-flex align-items-center justify-content-between pl-4 pr-4">
          <Checkbox
            checked={selectAll}
            onChange={() => {
              if (selectAll) {
                setSelectedBulkGroups([]);
              } else {
                const arr: any = [];

                allGroups?.items?.map((item: any) => {
                  arr.push(item?.id);
                });
                setSelectedBulkGroups(arr);
              }
            }}
            className="text-white font-size-12 font-weight-300"
          >
            {t("checkBox.selectAll")}
          </Checkbox>
          {selectedBulkGroups?.length > 0 && (
            <div onClick={deleteAll}>
              <Text className="text-white font-size-12 cursor-pointer">
                <DeleteOutlined style={{ color: "white", padding: "0.5rem" }} />
                {t("common.deleteSelected")}
              </Text>
            </div>
          )}
          {location.pathname === "/group-conversation" && (
            <Checkbox
              onChange={(e) => {
                const meta: any = { ...PAGINATION };
                if (e.target.checked) {
                  meta["unread"] = true;
                }

                if (search.length > 0) {
                  meta["search"] = search;
                }

                dispatch(
                  RequestAppAction.fetchGroupList({
                    id: did,
                    meta: meta,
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

                setShowUnreadMessages(e.target.checked);
              }}
              className="text-white font-size-12 font-weight-300"
            >
              {t("checkBox.showUnreadMessages")}
            </Checkbox>
          )}
        </div>
      </Space>
      <div
        ref={scrollRef}
        style={{
          height: "95%",
          overflowY: "auto",
          paddingBottom: "2rem",
          overflowX: "hidden",
        }}
      >
        {allGroups && allGroups?.items.length > 0 ? (
          allGroups?.items?.map((i: any, index: number) => (
            <div key={index}>
              <Row
                style={{
                  background:
                    selectedGroup?.id === i?.id
                      ? Colors.SelectedItemGrey
                      : Colors.white,
                  minHeight: "5.5rem",
                  cursor: "pointer",
                }}
                key={index}
              >
                <Col
                  span={selectedItemId === i?.id ? 4 : 5}
                  order={1}
                  className="d-flex align-items-center justify-content-around p-2"
                >
                  {selectedItemId !== i?.id && (
                    <div>
                      <Checkbox
                        checked={selectedBulkGroups.includes(i?.id)}
                        onChange={() => {
                          if (selectedBulkGroups.includes(i?.id)) {
                            setSelectedBulkGroups(
                              selectedBulkGroups.filter(
                                (item: any) => item !== i?.id
                              )
                            );
                          } else {
                            setSelectedBulkGroups((pre: any) => [
                              ...pre,
                              i?.id,
                            ]);
                          }
                        }}
                      />
                    </div>
                  )}

                  <div
                    onClick={() => {
                      onCLickRow(i);
                    }}
                    className="text-center "
                  >
                    <div>
                      <Avatar
                        size={40}
                        style={{
                          background: Colors.IconBackground,
                          color: Colors.IconColor,
                        }}
                      >
                        {i?.name?.charAt(0).toUpperCase()}
                      </Avatar>
                    </div>
                    <div>
                      <Text className="font-size-10">
                        {i?.Messages?.length > 0 &&
                          i?.Messages[0]?.updatedAt?.split("T")[0]}
                      </Text>
                    </div>
                    <div>
                      <Text className="font-size-10">
                        {i?.Messages?.length > 0 &&
                          formattedTime(i?.Messages[0]?.updatedAt)}
                      </Text>
                    </div>
                  </div>
                </Col>
                <Col
                  onClick={() => {
                    onCLickRow(i);
                  }}
                  span={selectedItemId === i?.id ? 15 : 18}
                  order={2}
                  className="d-flex align-items-center  justify-content-between p-2"
                >
                  <Col span={2}></Col>
                  <Col span={18}>
                    <Text className="font-size-16">{i?.name}</Text>
                    <br />
                    <div style={{ overflow: "hidden" }}>
                      <Text
                        style={{
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                        className="font-size-12"
                      >
                        {Array.isArray(i?.Messages) && i?.Messages?.length > 0
                          ? i?.Messages[0]?.contacts
                            ? (i?.Messages[0]?.contacts?.firstName ||
                                i?.Messages[0]?.contacts?.phoneNumber) +
                              " : " +
                              i?.Messages[0]?.content
                            : i?.Messages[0]?.username
                            ? i?.Messages[0]?.username
                            : "you" + " : " + i?.Messages[0]?.content
                          : ""}
                      </Text>
                    </div>
                  </Col>
                  <Col
                    span={3}
                    className="d-flex align-items-center justify-content-center"
                  >
                    {i?.unreadCount &&
                    location.pathname === "/group-conversation" &&
                    i?.unreadCount > 0 ? (
                      <Tag
                        style={{
                          borderRadius: 50,
                          background: Colors.Secondary,
                          color: Colors.white,
                        }}
                      >
                        {i?.unreadCount}
                      </Tag>
                    ) : null}
                  </Col>
                  <Col span={1}></Col>
                </Col>
                <Col
                  span={selectedItemId === i?.id ? 1 : 1}
                  order={3}
                  className="d-flex align-items-center justify-content-center p-2 box-shadow-right"
                >
                  <Space>
                    <EllipsisOutlined
                      onClick={() => toggleFourthColumn(i?.id)}
                      style={{
                        fontSize: "24px",
                        cursor: "pointer",
                        color: Colors.TitleGray,
                        transform: "rotate(90deg)",
                      }}
                    />
                  </Space>
                </Col>
                {selectedItemId === i?.id && (
                  <Col
                    span={selectedItemId === i?.id ? 4 : 0}
                    order={4}
                    style={{
                      opacity: selectedItemId === i?.id ? 1 : 0,
                      transition: "opacity 3.41s ease",
                      background: "#f4f6fa",
                    }}
                    className="d-flex align-items-center justify-content-around"
                  >
                    <Btn
                      className="text-center"
                      onClick={() => {
                        editModalRef.current?.openModal();
                        dispatch(selectGroup(i));
                        setEdit(i);
                      }}
                      icon={<EditOutlined />}
                      style={{ borderRadius: 50 }}
                    />
                    <Btn
                      shape="circle"
                      title=""
                      onClick={() => dele(i)}
                      icon={<DeleteOutlined />}
                    />
                  </Col>
                )}
              </Row>
              <Divider orientation="left" style={{ margin: "0px" }} />
              <EditGroupModal editItem={edit} ref={editModalRef} />
            </div>
          ))
        ) : fetchingData ? (
          <div
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              color: "#ccc",
              fontSize: "1rem",
              fontWeight: 300,
              marginTop: "2rem",
            }}
          >
            {t("common.fetchingData")}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              color: "#ccc",
              fontSize: "1rem",
              fontWeight: 300,
              marginTop: "2rem",
            }}
          >
            {t("common.noRecordFound")}
          </div>
        )}
        {scrollFetch && (
          <div
            style={{
              alignItems: "center",
              justifyContent: "center",
              display: "flex",
            }}
          >
            <Spin spinning />
          </div>
        )}
      </div>
      <div>{contextHolderDel}</div>
    </div>
  );
};

export default ListingGroups;
