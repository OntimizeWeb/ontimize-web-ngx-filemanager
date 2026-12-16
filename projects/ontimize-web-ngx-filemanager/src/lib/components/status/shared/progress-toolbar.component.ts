import { Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

/**
 * Header toolbar shared by the upload and download progress panels.
 */
@Component({
  selector: 'o-filemanager-progress-toolbar',
  templateUrl: './progress-toolbar.component.html',
  styles: ['.o-filemanager-progress-toolbar { display: block; width: 100%; }'],
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatToolbarModule],
  encapsulation: ViewEncapsulation.None,
  host: {
    '[class.o-filemanager-progress-toolbar]': 'true'
  }
})
export class OFileManagerProgressToolbarComponent {
  @Input() title: string;
  @Input() collapsed: boolean = false;

  @Output() readonly toggleCollapse = new EventEmitter<void>();
  @Output() readonly closed = new EventEmitter<void>();
}
