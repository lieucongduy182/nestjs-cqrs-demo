import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { VotedEvent } from './voted.event';

@EventsHandler(VotedEvent)
export class VotedHandlerService implements IEventHandler<VotedEvent> {
  async handle(event: VotedEvent) {
    console.log('Trigged Event. Vote recorded for Poll ID:', event.pollId);
  }
}
