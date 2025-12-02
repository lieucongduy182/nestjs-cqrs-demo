import { AggregateRoot, CommandHandler, EventPublisher, ICommandHandler } from "@nestjs/cqrs";
import { VotePollCommand } from "./vote-poll.command";
import { PollService } from "src/poll/poll.service";
import { VotedEvent } from "src/events/voted/voted.event";

@CommandHandler(VotePollCommand)
export class VotePollHandlerService extends AggregateRoot  implements ICommandHandler<VotePollCommand>{ 
  constructor(private readonly pollService: PollService, private publisher: EventPublisher) {
    super()
  }

  async execute(command: VotePollCommand): Promise<void> {
    const {pollId, option} = command

    this.pollService.votePoll(pollId, option)
    this.publisher.mergeObjectContext(this)

    console.log(`Voted option "${option}" in poll "${pollId}"`)
    this.apply(new VotedEvent(pollId));
    this.commit();
  }
}