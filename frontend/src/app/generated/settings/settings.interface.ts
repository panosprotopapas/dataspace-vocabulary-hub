/*
 * Generated code by Ampersand compiler
 * File:        settings/settings.interface.ts
 * Template:    component.interface.ts.txt
 * Context:     SemanticTreehouse
 */

import * as concepts from '../project.concepts';
import * as views from '../project.views';

export type SettingsInterface = concepts.Account & {
  _view_: views.AccountView;
  notificationChannels: Array<
    concepts.NotificationChannel & {
      _view_: undefined;
      id: concepts.NotificationChannel & {
        _view_: undefined;
      };
      channelType: concepts.NotificationChannelType & {
        _view_: undefined;
      };
      email: concepts.Emailaddress;
    }
  >;
  notificationConfigs: Array<
    concepts.NotificationConfig & {
      _view_: undefined;
      id: concepts.NotificationConfig & {
        _view_: undefined;
      };
      level: concepts.NotificationLevelPreset & {
        _view_: undefined;
      };
      digest: concepts.DigestType & {
        _view_: undefined;
      };
      channel: concepts.NotificationChannel & {
        _view_: undefined;
      };
      forProject: concepts.Project & {
        _view_: views.ProjectnameView;
      };
      isDefault: concepts.NotificationConfig & {
        _view_: undefined;
      };
    }
  >;
};