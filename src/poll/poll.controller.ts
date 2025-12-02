import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Command, CommandBus, QueryBus } from '@nestjs/cqrs';
import { GetPollQuery } from '../queries/get-poll/get-poll.query';
import { CreatePollDto } from 'src/command/dto/create-poll.dto';
import { CreatePollCommand } from 'src/command/create-poll/create-poll.command';
import { VotePollDto } from 'src/command/dto/vote-poll.dto';
import { VotePollCommand } from 'src/command/vote-poll/vote-poll.command';

@Controller('poll')
export class PollController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post('')
  async createPoll(@Body() createPollDto: CreatePollDto) {
    const res = await this.commandBus.execute(
      new CreatePollCommand(createPollDto),
    );
    return {
      message: 'Poll created successfully',
      data: {
        pollId: res.id,
      },
    };
  }

  @Post('/vote')
  async votePoll(@Body() votePollDto: VotePollDto) {
    await this.commandBus.execute(
      new VotePollCommand(votePollDto.pollId, votePollDto.option),
    );

    return { message: 'Vote recorded successfully' };
  }

  @Get(':id')
  getPollById(@Param('id') id: string) {
    const poll = this.queryBus.execute(new GetPollQuery(id));
    return poll;
  }
}
