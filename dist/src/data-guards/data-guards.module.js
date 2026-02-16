"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataGuardsModule = void 0;
const common_1 = require("@nestjs/common");
const data_guards_controller_1 = require("./data-guards.controller");
const data_guards_service_1 = require("./data-guards.service");
let DataGuardsModule = class DataGuardsModule {
};
exports.DataGuardsModule = DataGuardsModule;
exports.DataGuardsModule = DataGuardsModule = __decorate([
    (0, common_1.Module)({
        controllers: [data_guards_controller_1.DataGuardsController],
        providers: [data_guards_service_1.DataGuardsService]
    })
], DataGuardsModule);
//# sourceMappingURL=data-guards.module.js.map