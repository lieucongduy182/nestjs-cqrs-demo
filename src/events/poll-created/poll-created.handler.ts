import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { PollCreatedEvent } from './poll-created.event';

@EventsHandler(PollCreatedEvent)
export class PollCreatedHandler implements IEventHandler<PollCreatedEvent> {
  async handle(event: PollCreatedEvent) {
    console.log('Trigged Event. Poll created with ID:', event.pollId);
  }
}
