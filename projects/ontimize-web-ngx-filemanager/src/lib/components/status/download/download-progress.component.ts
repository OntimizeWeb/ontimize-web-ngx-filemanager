import { AfterViewInit, Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { OFileManagerTranslatePipe } from '../../../util/o-filemanager-translate.pipe';
import { PROGRESS_PANEL_ANIMATIONS } from '../shared/progress-panel.animations';
import { OFileManagerProgressToolbarComponent } from '../shared/progress-toolbar.component';

export const DEFAULT_INPUTS_DOWNLOAD_PROGRESS = [
  'title',
  'files'
];

export const DEFAULT_OUTPUTS_DOWNLOAD_PROGRESS = [
];

@Component({
  selector: 'download-progress',
  templateUrl: './download-progress.component.html',
  styleUrls: ['./download-progress.component.scss'],
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatListModule, MatProgressSpinnerModule, OFileManagerProgressToolbarComponent],
  inputs: DEFAULT_INPUTS_DOWNLOAD_PROGRESS,
  outputs: DEFAULT_OUTPUTS_DOWNLOAD_PROGRESS,
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.download-progress]': 'true'
  },
  animations: PROGRESS_PANEL_ANIMATIONS
})

export class DownloadProgressComponent implements AfterViewInit {
  _title: string;
  protected _files: any[] = [];

  isOpened: boolean = false;
  onCloseFunction: Function;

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

  onCancelFileDownload(file: any) {
    if (file.subscription) {
      file.subscription.unsubscribe();
      file.cancelled = true;
    }
  }

  getText(file: any): string {
    if (file && file.name) {
      return file.name;
    }
    const quantityStr = file && file.filesQuantity ? '  (' + file.filesQuantity + ')' : '';
    return this.translatePipe.transform('MESSAGES.COMPRESSING_FILES') + quantityStr;
  }

  get cancelledDownloadText(): string {
    return this.translatePipe.transform('MESSAGES.DOWNLOAD_CANCELLED');
  }

  get files(): any[] {
    return this._files;
  }

  set files(arg: any[]) {
    this._files = arg;
  }

  get title(): string {
    return this._title;
  }

  set title(arg: string) {
    this._title = arg;
  }
}