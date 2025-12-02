import { Injectable } from '@nestjs/common';
import { ofType, Saga } from '@nestjs/cqrs';
import { map, Observable, tap } from 'rxjs';
import { PublishPollResultCommand } from 'src/command/publish-result/publish-poll-result.command';
import { VotedEvent } from 'src/events/voted/voted.event';

@Injectable()
export class PollSagas {
  @Saga()
  userVoted(events$: Observable<any>): Observable<PublishPollResultCommand> {
    return events$.pipe(
      ofType(VotedEvent),
      tap((e) => console.log(`Poll ${e.pollId} ended event received`)),
      map((event) => new PublishPollResultCommand(event.pollId)),
    );
  }
}
