import { HttpClient } from '@angular/common/http';
import { Component, computed, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { firstValueFrom } from 'rxjs';
import { BackendService } from 'src/app/generated/backend.service';
import { ProjectsInterface } from 'src/app/generated/projects/projects.interface';
import { SettingsInterface } from 'src/app/generated/settings/settings.interface';
import { AuthService } from 'src/app/shared_sth/auth/auth.service';
import { MyMessageService } from 'src/app/shared_sth/services/my-message.service';

@Component({
  selector: 'app-notification-settings',
  standalone: true,
  imports: [DropdownModule, FormsModule, InputTextModule],
  templateUrl: './notification-settings.component.html',
  styleUrl: './notification-settings.component.scss',
})
export class NotificationSettingsComponent implements OnInit {
  levels = ['all', 'participate', 'mention', 'none'];
  settings = signal<SettingsInterface | null>(null);
  projects = signal<ProjectsInterface | null>(null);
  email = signal('');
  saveEmailTimeout = 0;

  defaultConfig = computed(() =>
    this.settings()?.notificationConfigs.find((c) => c.isDefault),
  );
  projectLevels = computed(() => {
    const result: Record<string, string> = {};
    for (let project of this.projects() ?? []) {
      result[project._id_] =
        this.getConfigForProject(project._id_)?.level._label_ ?? 'global';
    }
    return result;
  });

  getConfigForProject(projectId: string) {
    return this.settings()?.notificationConfigs.find(
      (c) => c.forProject?._id_ === projectId,
    );
  }

  constructor(
    private backendService: BackendService,
    private http: HttpClient,
    private auth: AuthService,
    private messageService: MyMessageService,
  ) {}

  ngOnInit() {
    this.refreshSettings();

    this.backendService.getProjects().subscribe({
      next: (projects) => {
        this.projects.set(projects);
      },
      error: (error) => {
        this.messageService.error($localize`Error fetching projects`);
      },
    });
  }

  async refreshSettings() {
    this.backendService.getSettings().subscribe({
      next: (settings) => {
        this.settings.set(settings);
        this.email.set(settings?.notificationChannels[0]?.email ?? '');
      },
      error: (error) => {
        this.messageService.error($localize`Error fetching settings`);
      },
    });
  }

  setEmail() {
    window.clearTimeout(this.saveEmailTimeout);
    this.saveEmailTimeout = window.setTimeout(
      () => this.updateEmail(this.email()),
      500,
    );
  }

  async updateEmail(email: string) {
    const settings = this.settings();
    if (!settings) return;

    this.http
      .patch(`resource/SESSION/1/settings/${this.auth.account().id}`, [
        {
          op: 'replace',
          path: `notificationChannels/${settings.notificationChannels[0]._id_}/email`,
          value: email,
        },
      ])
      .subscribe({
        next: () => this.success(),
        error: (error) => {
          this.messageService.error($localize`Error updating settings`);
        },
      });
  }

  async updateConfigLevel(
    config: SettingsInterface['notificationConfigs'][number],
    level: string,
  ) {
    console.log('Updating config:', config, level);
    this.http
      .patch(`resource/SESSION/1/settings/${this.auth.account().id}`, [
        {
          op: 'remove',
          path: `notificationConfigs/${config._id_}/level`,
          value: config.level?._label_ ?? 'participate',
        },
        {
          op: 'add',
          path: `notificationConfigs/${config._id_}/level`,
          value: level,
        },
      ])
      .subscribe({
        next: () => this.success(),
        error: (error) => {
          this.messageService.error($localize`Error updating config`);
        },
      });
  }

  async createConfig(projectId: string, level: string) {
    console.log('Creating config:', projectId, level);

    this.http
      .post(
        `resource/SESSION/1/settings/${this.auth.account().id}/notificationConfigs`,
        {
          forProject: projectId,
          level: level,
        },
      )
      .subscribe({
        next: () => this.success(),
        error: (error) => {
          this.messageService.error(
            $localize`Error saving notification settings`,
          );
        },
      });
  }

  async deleteConfig(config: SettingsInterface['notificationConfigs'][number]) {
    console.log('Deleting config:', config);
    this.http
      .delete(
        `resource/SESSION/1/settings/${this.auth.account().id}/notificationConfigs/${config._id_}`,
      )
      .subscribe({
        next: () => this.success(),
        error: (error) => {
          this.messageService.error($localize`Error deleting config`);
        },
      });
  }

  success() {
    this.messageService.add({
      severity: 'success',
      summary: $localize`Success`,
      detail: $localize`Notification settings saved`,
    });

    this.refreshSettings();
  }

  async updateProjectLevel(project: ProjectsInterface[number], level: string) {
    const config = this.getConfigForProject(project._id_);
    if (config) {
      if (level === 'global') {
        this.deleteConfig(config);
      } else {
        this.updateConfigLevel(config, level);
      }
    } else {
      this.createConfig(project._id_, level);
    }
  }
}
