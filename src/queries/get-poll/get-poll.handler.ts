import { IQueryHandler, QueryHandler } from '@nestjs/cqrs';
import { GetPollQuery } from './get-poll.query';
import { PollService } from 'src/poll/poll.service';
import { Poll } from 'src/poll/poll.interface';
import { NotFoundException } from '@nestjs/common';

@QueryHandler(GetPollQuery)
export class GetPollHandlerService implements IQueryHandler<GetPollQuery> {
  constructor(private readonly pollService: PollService) {}

  async execute(event: GetPollQuery): Promise<Poll> {
    const poll = this.pollService.findById(event.id);

    if (!poll) {
      throw new NotFoundException('Poll not found');
    }

    return poll;
  }
}
