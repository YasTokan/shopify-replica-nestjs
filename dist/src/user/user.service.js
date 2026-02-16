"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const argon = __importStar(require("argon2"));
const response_dto_1 = require("./dtos/response.dto");
const client_1 = require("@prisma/client/runtime/client");
const jwt_1 = require("@nestjs/jwt");
let UserService = class UserService {
    prismaService;
    jwtService;
    constructor(prismaService, jwtService) {
        this.prismaService = prismaService;
        this.jwtService = jwtService;
    }
    getUser() {
        return { msg: 'get user ' };
    }
    async createUser(dto) {
        const hashedPassword = await argon.hash(dto.password);
        console.log('hashed password', hashedPassword);
        try {
            const savedUser = await this.prismaService.user.create({
                data: {
                    email: dto.email,
                    password: hashedPassword,
                },
                select: {
                    id: true,
                    email: true,
                    name: true,
                    createdAt: true,
                    updatedAt: true,
                }
            });
            const responseDto = new response_dto_1.ResponseDto();
            responseDto.msg = 'create user';
            responseDto.data = [savedUser];
            responseDto.error = false;
            return { responseDto };
        }
        catch (error) {
            if (error instanceof client_1.PrismaClientKnownRequestError && error.code === 'P2002') {
                const responseDto = new response_dto_1.ResponseDto();
                responseDto.msg = 'email already exists';
                responseDto.error = true;
                return { responseDto };
            }
        }
        const responseDto = new response_dto_1.ResponseDto();
        responseDto.msg = 'Error creating user';
        responseDto.error = true;
        return { responseDto };
    }
    async loginUser(authDto) {
        console.log("authDto.email ", authDto.email);
        const user = await this.prismaService.user.findUnique({ where: { email: authDto.email } });
        if (!user) {
            throw new common_1.ForbiddenException("Wrong Credinitional");
        }
        const isMatched = await argon.verify(user.password ? user.password : "", authDto.password);
        console.log("user.email ", user?.email ?? "");
        if (!isMatched) {
            throw new common_1.ForbiddenException("Wrong Credinitional");
        }
        const responseDto = new response_dto_1.ResponseDto();
        responseDto.msg = 'You have singed in';
        responseDto.error = false;
        responseDto.data = [];
        responseDto.data.push(user);
        return { responseDto, ...await this.signToken(user.id, user.email) };
    }
    async signToken(userId, email) {
        const payload = {
            sub: userId,
            email,
        };
        return { accessToken: await this.jwtService.signAsync(payload) };
    }
};
exports.UserService = UserService;
exports.UserService = UserService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, jwt_1.JwtService])
], UserService);
//# sourceMappingURL=user.service.js.map