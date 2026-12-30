// import { Module } from '@nestjs/common';
// import { AppController } from './app.controller.js';
// import { AppService } from './app.service.js';
// import { ProductsModule } from './products/products.module.js';

// @Module({
//   imports: [ProductsModule],
//   controllers: [AppController],
//   providers: [AppService],
// })
// export class AppModule {}



import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';

import { ProductsModule } from './products/products.module.js';
import { CategoriesModule } from './categories/categories.module.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';
import { Authguard } from './auth/guards/auth.guard.js';
import { Rolesguard } from './auth/guards/roles.guard.js';
import { AddressesModule } from './addresses/addresses.module.js';

@Module({
  imports: [
  ConfigModule.forRoot({ isGlobal: true }),
  ThrottlerModule.forRoot([{ ttl: 60000, limit: 5 }]),
  MongooseModule.forRootAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => ({
      uri: configService.get<string>('MONGODB_URI'),
    }),
  }),
  UsersModule,
  AuthModule,
  ProductsModule,
  AddressesModule,
],
providers: [],
})
export class AppModule {}