import { BadRequestException, Injectable } from '@nestjs/common';
import { Poll } from './poll.interface';

@Injectable()
export class PollService {
  private polls: Poll[] = [
    {
      id: '1',
      name: 'what is your favorite frontend javascript framework',
      createdAt: '2025-06-22T06:59:49.132Z',
      options: [
        {
          option: 'Angular',
          votes: 0,
        },
        {
          option: 'Vue',
          votes: 0,
        },
        {
          option: 'React',
          votes: 0,
        },
      ],
      ended: false,
    },
  ];

  async savePoll(poll: Poll): Promise<Poll> {
    this.polls.push(poll);
    return poll;
  }

  findById(id: string): Poll | undefined {
    return this.polls.find((poll) => poll.id === id);
  }

  votePoll(id: string, option: string): Poll | undefined {
    const poll = this.findById(id);

    if (!poll) throw new BadRequestException('Poll not found');

    const opt = poll.options.find((o) => o.option === option);

    if (opt) opt.votes++;

    return poll;
  }
}
