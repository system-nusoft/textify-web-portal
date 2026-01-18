"use strict";
// import { HttpService } from '../http';
// import { prepareErrorResponse, prepareResponseObject } from '../http/response';
// import { RESPONSE_TYPES } from '../../constants/response-types';
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.AppService = void 0;
// export class AppService extends HttpService {
//   fetchAppData = async (baseAuthUrl: string): Promise<any>  => {
//     try {
//       // Example of an API call to fetch the app-data
//       // This would be consumed in an async action
//       const apiResponse = await this.post(`${baseAuthUrl}app`,
//         undefined );
//       return prepareResponseObject(apiResponse, RESPONSE_TYPES.SUCCESS);
//     } catch (error) {
//       throw prepareErrorResponse(error);
//     }
//   };
// }
var endpoints_1 = require("src/constants/endpoints");
var response_types_1 = require("../../constants/response-types");
var http_1 = require("../http");
var response_1 = require("../http/response");
var AppService = /** @class */ (function (_super) {
    __extends(AppService, _super);
    function AppService() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.fetchAppData = function (baseAuthUrl) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.post(baseAuthUrl + "app", undefined)];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_1 = _a.sent();
                        throw response_1.prepareErrorResponse(error_1);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchUserDetails = function (baseApiUrl) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_2;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHDIDS)];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_2 = _a.sent();
                        throw response_1.prepareErrorResponse(error_2);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.postSignout = function (baseApiUrl) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.post(baseApiUrl + endpoints_1["default"].SIGNOUT)];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_3 = _a.sent();
                        throw response_1.prepareErrorResponse(error_3);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchConversations = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHCONVERSATIONS(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_4 = _a.sent();
                        throw response_1.prepareErrorResponse(error_4);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchConversationsById = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHCONVERSATIONSBYID(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_5 = _a.sent();
                        throw response_1.prepareErrorResponse(error_5);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchContacts = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_6;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHCONTACTS(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_6 = _a.sent();
                        throw response_1.prepareErrorResponse(error_6);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchNotes = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_7;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHNOTES(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_7 = _a.sent();
                        throw response_1.prepareErrorResponse(error_7);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.postNotes = function (baseApiUrl, id, data) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_8;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.post(baseApiUrl + endpoints_1["default"].FETCHNOTES(id), data)];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_8 = _a.sent();
                        throw response_1.prepareErrorResponse(error_8);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchUser = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_9;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHUSER(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_9 = _a.sent();
                        throw response_1.prepareErrorResponse(error_9);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.putNotes = function (baseApiUrl, id, data) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_10;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.put(baseApiUrl + endpoints_1["default"].EDITNOTE(id), data)];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_10 = _a.sent();
                        throw response_1.prepareErrorResponse(error_10);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.deleteNotes = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_11;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this["delete"](baseApiUrl + endpoints_1["default"].EDITNOTE(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_11 = _a.sent();
                        throw response_1.prepareErrorResponse(error_11);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.fetchScheduleMessage = function (baseApiUrl, id) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_12;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        return [4 /*yield*/, this.get(baseApiUrl + endpoints_1["default"].FETCHSCHEDULEMESSAGE(id))];
                    case 1:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 2:
                        error_12 = _a.sent();
                        throw response_1.prepareErrorResponse(error_12);
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        _this.postScheduleMessage = function (baseApiUrl, id, data) { return __awaiter(_this, void 0, Promise, function () {
            var apiResponse, error_13;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        console.log("service data............", data);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.post(baseApiUrl + endpoints_1["default"].FETCHSCHEDULEMESSAGE(id), data)];
                    case 2:
                        apiResponse = _a.sent();
                        return [2 /*return*/, response_1.prepareResponseObject(apiResponse, response_types_1.RESPONSE_TYPES.SUCCESS)];
                    case 3:
                        error_13 = _a.sent();
                        throw response_1.prepareErrorResponse(error_13);
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        return _this;
    }
    return AppService;
}(http_1.HttpService));
exports.AppService = AppService;
