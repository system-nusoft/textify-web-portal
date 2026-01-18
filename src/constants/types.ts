export interface DataType {
  id: React.Key;
  companyname: string;
  monthlyusage: string;
  category: string;
  status: string;
  created: any;
  lastactivity: any;
}

export interface UserDataType {
  id: React.Key;
  did: number;
  monthlyusage: number;
  notification_email: string;
  status: string;
}

export interface UserDid {
  companyId: number;
  createdAt: string;
  did: string;
  email: null | string;
  id: number;
  status: string;
  tn: string;
  updatedAt: string;
}

export interface Users {
  additionalEmail: null | string;
  companyId: number;
  createdAt: string;
  deviceToken: string;
  dids: UserDid[];
  email: string; // This is set as "string," but it should typically be a valid email address
  id: number;
  name: string;
  phoneNumber: string;
  roleId: number;
  roles: {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
  status: string;
  updatedAt: string;
  username: string;
}

export interface User {
  userName: string;
  contactName: string;
  email: string;
  additionalEmail: string;
  permissionLevel: string;
  status: string;
  currentMonthUsage: string;
}

export type HtmlButtonType = "button" | "submit" | "reset";

export type ButtonShapeType = "circle" | "default" | "round" | undefined;
