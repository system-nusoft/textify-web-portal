import { DownOutlined, UserOutlined } from "@ant-design/icons";
import { Dropdown, Menu, Space, Typography, notification } from "antd";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { io } from "socket.io-client";
import { PAGINATION } from "src/constants/common";
import { LocalStorageService } from "src/services/local-storage";
import { getLoginData } from "src/store/selectors/features/auth";
import { getCurrentDidId } from "src/store/selectors/features/currentDid";
import { getLoggedInUserData } from "src/store/selectors/features/loggedInUser";
import {
  getBaseUrl,
  getPreferenceData,
} from "src/store/selectors/features/preference";
import RequestAppAction from "src/store/slices/appActions";
import { clearLoggedInUser } from "src/store/slices/features/LoggedInUser";
import { clearConversationById } from "src/store/slices/features/conversationsById";
import { setId } from "src/store/slices/features/currentDid";
import { setContactUser } from "src/store/slices/features/currentUserContact";
import { setConversationUser } from "src/store/slices/features/currentUserConversation";
import { clearDidNotification } from "src/store/slices/features/didNotification";
import { clearEvents } from "src/store/slices/features/fetchEvents";
import { clearGroupMessages } from "src/store/slices/features/groupMessages";
import { clearGroupData } from "src/store/slices/features/groups";
import { clearNotes } from "src/store/slices/features/notes";
import { clearPlan } from "src/store/slices/features/plan";
import { clearScheduleMessage } from "src/store/slices/features/scheduleMessages";
import { selectGroup } from "src/store/slices/features/selectedGroup";
import { clearUser } from "src/store/slices/features/user";
import Colors from "src/themes/colors";
import useSound from "use-sound";
import mySound from "../../assets/sound/sound.mp3";

const { Text } = Typography;
interface HeaderProps {
  onClick?: () => void;
  onLogout?: () => void;
  user?: string;
  dids?: any;
}

let socketDid: any;
let userId: any;
let audioNotification: boolean;
let allDids: any;

const localStorageService = new LocalStorageService();

const Header = ({ onLogout, user, dids }: HeaderProps) => {
  const { t } = useTranslation();
  const [currentDid, setCurrentDid] = useState<any>("");
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(getLoginData);
  const selectedUser = useSelector(getLoginData);
  const currentUser: any = useSelector(getLoggedInUserData);
  const did = useSelector(getCurrentDidId);
  const preferencesData = useSelector(getPreferenceData);
  const [token, setToken] = useState<string | null>(null);
  const [otherDids, setOtherDids] = useState<{ data: number; did: number }[]>(
    []
  );
  const baseUrl = useSelector(getBaseUrl);
  const [play] = useSound(mySound, {
    interrupt: true,
    soundEnabled: true,
  });
  const [playing, setPlaying] = useState(false);
  const [groupSound, setGroupSound] = useState(false);
  const menu = (
    <Menu>
      {dids?.dids
        ?.filter((item: any) => item.did !== currentDid?.did)
        .map((item: any, index: number) => {
          const number = otherDids?.filter((i) => i?.did === item?.id);

          return (
            <div key={index}>
              <Menu.Item
                onClick={() => {
                  setCurrentDid(item);
                  dispatch(setId(item.id));
                  dispatch(selectGroup(null));
                  dispatch(clearGroupMessages());
                  dispatch(clearGroupData());
                  dispatch(clearConversationById());
                  dispatch(clearNotes());
                  dispatch(setContactUser(null));
                  dispatch(clearEvents());
                  dispatch(setConversationUser(null));
                  dispatch(clearScheduleMessage());
                  dispatch(clearUser());
                  dispatch(clearPlan());
                  if (number[0]?.did === item.id) {
                    dispatch(clearDidNotification());
                    setOtherDids([]);
                  }
                }}
                key={index}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  {item.did}{" "}
                  {number[0]?.data > 0 ? (
                    <div
                      style={{
                        background: Colors.Secondary,
                        height: "0.5rem",
                        width: "0.5rem",
                        marginLeft: "0.5rem",
                        borderRadius: 100,
                        color: Colors.white,
                        fontSize: "0.65rem",
                      }}
                    />
                  ) : (
                    <></>
                  )}
                </div>
              </Menu.Item>
            </div>
          );
        })}
    </Menu>
  );

  audioNotification = preferencesData?.audioNotification;

  useEffect(() => {
    if (dids && !currentDid) {
      setCurrentDid(dids?.dids[0]);
      dispatch(setId(dids?.dids[0].id));
    }

    if (dids) {
      const meta: any = { ...PAGINATION };

      dispatch(
        RequestAppAction.fetchGroupList({
          id: dids?.dids[0]?.id,
          meta: meta,
        })
      );
    }
  }, [dids]);

  useEffect(() => {
    if (user) {
      dispatch(RequestAppAction.fetchPreference());
    }
  }, [user]);

  useEffect(() => {
    if (!isLoggedIn) {
      setCurrentDid("");
      dispatch(setId(0));
      dispatch(clearLoggedInUser());
    }
  }, [isLoggedIn]);

  useEffect(() => {
    if (isLoggedIn && selectedUser) {
      dispatch(RequestAppAction.getLoggedInUser());
    }
  }, [selectedUser]);

  const getToken = async () => {
    const token = await localStorageService.fetch("authToken");

    if (token) {
      setToken(token);
    }
  };

  useEffect(() => {
    getToken();
  }, []);

  socketDid = did;
  userId = currentUser?.id;
  allDids = dids?.dids || [];

  useEffect(() => {
    if (token) {
      const socket = io(`${baseUrl}events?Authorization=Bearer ${token}`, {
        transports: ["websocket"],
      });

      socket.on("newMessage", (res) => {
        let notSelectedDids = allDids?.filter(
          (i: { id: string }) => i.id !== socketDid
        );

        if (notSelectedDids?.length > 0) {
          notSelectedDids?.map((i: { id: string }) => {
            dispatch(
              RequestAppAction.fetchDidNotification({
                id: i?.id,
                meta: "",
                cbSuccess: (res: { data: number; did: number }) => {
                  if (
                    !otherDids?.some(
                      (e: { did: string | number }) => e?.did === i?.id
                    )
                  ) {
                    let temp = [...otherDids];

                    temp.push(res);
                    setOtherDids(temp);
                  }
                },
              })
            );
          });
        }
        if (res) {
          if (Object.keys(res).includes("groupId")) {
            if (res.userId !== userId) {
              notification.info({ message: t("message.group") });
              dispatch(
                RequestAppAction.fetchGroupList({
                  id: socketDid,
                  meta: "",
                })
              );
              if (audioNotification) {
                setGroupSound(true);
              }
            }
          } else {
            if (res.userId === userId) {
              dispatch(
                RequestAppAction.fetchConversations({
                  id: socketDid,
                  meta: "",
                })
              );
              notification.info({ message: t("message.user") });
              if (audioNotification) {
                setPlaying(true);
              }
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
    if ((playing || groupSound) && user) {
      const context = new AudioContext();
      context.resume().then(() => {
        play();
      });
      setGroupSound(false);
      setPlaying(false);
    }
  }, [playing, groupSound]);

  return (
    <Space
      align="center"
      style={{
        backgroundColor: "#1C4DA1",
        width: "100%",
        height: "4rem",
        position: "sticky",
        display: "flex",
        justifyContent: "space-between",
        cursor: "pointer",
      }}
    >
      <img
        alt=""
        style={{
          padding: "1.8rem 2rem 1.5rem 1rem",
          width: "8rem",
        }}
        src={require("../../assets/images/textmeanywhere.png")}
      />
      {user && (
        <>
          <Space className="d-flex algin-items-center justify-content-around">
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignContent: "center",
              }}
            >
              {currentUser?.companies ? (
                <Text
                  className="font-size-18 font-weight-800 text-white"
                  style={{ textAlign: "center" }}
                >
                  {currentUser?.companies?.name}
                </Text>
              ) : (
                <></>
              )}

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <UserOutlined
                  style={{
                    color: "white",
                    fontSize: "1.25rem",
                    cursor: "pointer",
                    marginRight: "0.5rem",
                  }}
                />

                <Text className="font-size-18 font-weight-800 text-white pr-5">
                  {user}
                </Text>
                <Dropdown
                  overlay={menu}
                  disabled={dids?.dids?.length < 2}
                  placement="bottomLeft"
                  className=" pl-5 bg-primary text-white"
                >
                  <div>
                    {currentDid?.did}{" "}
                    {dids?.dids?.length > 1 ? <DownOutlined /> : <></>}
                  </div>
                </Dropdown>
              </div>
            </div>
          </Space>
          <Space
            style={{
              color: "white",
              padding: "0 2rem",
              margin: 0,
            }}
          >
            <Text
              style={{
                fontSize: "1.12rem",
                cursor: "pointer",
                color: "white",
              }}
              onClick={onLogout}
            >
              {t("common.logout")}
            </Text>
          </Space>
        </>
      )}
    </Space>
  );
};
export default Header;
