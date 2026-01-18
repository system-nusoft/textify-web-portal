import { ROLES } from '../constants/roles';
import { Dashboard, Plan, Contacts, GroupContacts, Password, GroupConverstion, Preferences, Templates, TimeOfDay, Vacation, KeyWords } from '../pages';

// TODO:
/*
* 1. Make title optional
* 2. Make title multi type support ie: (string, node, react element)
* 3. Add child route support
* */


// eslint-disable-next-line import/no-anonymous-default-export
export default [
  {
    component: Dashboard,
    path: '/dashboard',
    title: 'Dashboard',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
    ],
  },
  {
    component: Contacts,
    path: '/contacts',
    title: 'Contacts',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: GroupContacts,
    path: '/group-contacts',
    title: 'GroupContacts',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: GroupConverstion,
    path: '/group-converstion',
    title: 'GroupConverstion',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: Password,
    path: '/setting/password',
    title: 'Password',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: Preferences,
    path: '/setting/preferences',
    title: 'Preferences',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: Templates,
    path: '/setting/templates',
    title: 'Templates',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: TimeOfDay,
    path: '/setting/time-of-day',
    title: 'Time Of Day',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: Vacation,
    path: '/setting/vacation',
    title: 'Vacation',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: KeyWords,
    path: '/setting/keywords',
    title: 'KeyWord',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
  {
    component: Plan,
    path: '/plan',
    title: 'Plan',
    permission: [
      ROLES.SUPER_ADMIN,
      ROLES.ADMIN,
      ROLES.MANAGER,
      ROLES.CUSTOMER,
    ],
  },
];
