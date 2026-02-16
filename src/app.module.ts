import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { DataGuardsModule } from './data-guards/data-guards.module';
import { JwtGuard } from './user/guards/auth.guard';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env', // optional, but makes it explicit
    }),
    PrismaModule,
    UserModule,
    PrismaModule, AuthModule, DataGuardsModule],
  controllers: [AppController],
  providers: [AppService , JwtGuard],
})
export class AppModule { }
