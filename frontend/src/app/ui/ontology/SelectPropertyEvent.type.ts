import { PropertyWrap } from 'src/app/ui/message-model/wizard.model';

export type SelectPropertyEvent = Array<{
  property: PropertyWrap;
  targetUri: string;
}>;
