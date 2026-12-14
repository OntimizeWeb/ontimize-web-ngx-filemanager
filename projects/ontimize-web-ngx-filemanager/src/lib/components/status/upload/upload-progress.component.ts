import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { OFileManagerTranslatePipe } from '../../../util';
import { PROGRESS_PANEL_ANIMATIONS } from '../shared/progress-panel.animations';
import { OFileManagerProgressToolbarComponent } from '../shared/progress-toolbar.component';

export const DEFAULT_INPUTS_UPLOAD_PROGRESS = [
  'title',
  'uploaderFiles : files'
];

export const DEFAULT_OUTPUTS_UPLOAD_PROGRESS = [
];

@Component({
  selector: 'upload-progress',
  templateUrl: './upload-progress.component.html',
  styleUrls: ['./upload-progress.component.scss'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatListModule, MatProgressSpinnerModule, OFileManagerProgressToolbarComponent],
  inputs: DEFAULT_INPUTS_UPLOAD_PROGRESS,
  outputs: DEFAULT_OUTPUTS_UPLOAD_PROGRESS,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.upload-progress]': 'true'
  },
  animations: PROGRESS_PANEL_ANIMATIONS
})

export class UploadProgressComponent implements AfterViewInit {
  _title: string;
  protected _uploaderFiles: any[] = [];

  isOpened: boolean = false;
  onCloseFunction: Function;
  onCancelItemUpload: Function;

  collapsed: boolean = false;
  translatePipe: OFileManagerTranslatePipe;

  ngAfterViewInit() {
    this.isOpened = true;
  }

  onClose() {
    if (this.onCloseFunction) {
      this.isOpened = false;
      this.onCloseFunction();
    }
  }

  onToggleCollapse() {
    this.collapsed = !this.collapsed;
  }

  _getExpandedState(): any {
    return this.collapsed ? 'collapsed' : 'expanded';
  }

  _getContainerState(): any {
    return this.isOpened ? 'opened' : 'closed';
  }

  onCancelFileUpload(file: any) {
    if (this.onCancelItemUpload) {
      this.onCancelItemUpload(file);
    }
  }

  get cancelledUploadText(): string {
    return this.translatePipe.transform('MESSAGES.UPLOADING_CANCELLED');
  }

  get uploaderFiles(): any[] {
    return this._uploaderFiles;
  }

  set uploaderFiles(arg: any[]) {
    this._uploaderFiles = arg;
  }

  get title(): string {
    return this._title;
  }

  set title(arg: string) {
    this._title = arg;
  }
}
