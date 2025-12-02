import { Query } from '@nestjs/cqrs';
import { Poll } from 'src/poll/poll.interface';

export class GetPollQuery extends Query<Poll> {
  constructor(public readonly id: string) {
    super();
  }
}
