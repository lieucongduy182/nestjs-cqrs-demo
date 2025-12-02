import { CommandHandler, EventBus, ICommandHandler } from '@nestjs/cqrs';
import { CreatePollCommand } from './create-poll.command';
import { Poll } from 'src/poll/poll.interface';
import { PollService } from 'src/poll/poll.service';
import { PollCreatedEvent } from 'src/events/poll-created/poll-created.event';

@CommandHandler(CreatePollCommand)
export class CreatePollHandlerService implements ICommandHandler<CreatePollCommand> {
  constructor(
    private readonly pollService: PollService,
    private readonly eventBus: EventBus,
  ) {}

  async execute(event: CreatePollCommand): Promise<{ id: string }> {
    const { name, options } = event.pollData;

    const poll: Poll = {
      id: Math.random().toString(36).substring(2, 15),
      name,
      options: options.map((option) => ({ option, votes: 0 })),
      createdAt: new Date(),
      ended: false,
    };

    await this.pollService.savePoll(poll);
    await this.eventBus.publish(new PollCreatedEvent(poll.id))

    return { id: poll.id };
  }
}
