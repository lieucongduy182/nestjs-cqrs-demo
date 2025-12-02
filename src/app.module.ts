import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PollModule } from './poll/poll.module';

@Module({
  imports: [CqrsModule.forRoot(), PollModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
