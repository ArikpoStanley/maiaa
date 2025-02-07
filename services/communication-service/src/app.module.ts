import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ChatModule } from './chat/chat.module';
import { NotificationModule } from './notification/notification.module';
import { EmailModule } from './email/email.module';
import { IdmsModule } from './idms/idms.module';
import { ConfigModule } from './config/config.module';

@Module({
  imports: [ChatModule, NotificationModule, EmailModule, IdmsModule, ConfigModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
