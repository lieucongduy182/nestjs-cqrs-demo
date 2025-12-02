import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { PublishPollResultCommand } from './publish-poll-result.command';

@CommandHandler(PublishPollResultCommand)
export class PublishPollResultHandlerService implements ICommandHandler<PublishPollResultCommand> {
  async execute(command: PublishPollResultCommand): Promise<boolean> {
    const { pollId } = command;
    console.log(`Publishing results for poll "${pollId}"`);
    return true;
  }
}
