import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProxyController } from './proxy.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    HttpModule,
    PassportModule,
    JwtModule.register({
      secret: 'SUPPLY_CHAIN_SECRET',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  controllers: [AppController, ProxyController],
  providers: [AppService, AuthService, JwtStrategy],
})
export class AppModule { }
