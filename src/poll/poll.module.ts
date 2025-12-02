import { Module } from '@nestjs/common';
import { PollController } from './poll.controller';
import { PollService } from './poll.service';
import { GetPollHandlerService } from '../queries/get-poll/get-poll.handler';
import { CreatePollHandlerService } from '../command/create-poll/create-poll.handler';
import { PollCreatedHandler } from 'src/events/poll-created/poll-created.handler';
import { VotedHandlerService } from 'src/events/voted/voted.handler';
import { PublishPollResultHandlerService } from 'src/command/publish-result/publish-poll-result.handler';
import { VotePollHandlerService } from 'src/command/vote-poll/vote-poll.handler';
import { PollSagas } from 'src/sagas/poll-sagas';

@Module({
  controllers: [PollController],
  providers: [
    PollService,
    GetPollHandlerService,
    CreatePollHandlerService,
    VotePollHandlerService,
    VotedHandlerService,
    PollSagas,
    PollCreatedHandler,
    PublishPollResultHandlerService,
  ],
})
export class PollModule {}
