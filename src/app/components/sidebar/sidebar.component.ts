import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent {
  @Output() viewChanged = new EventEmitter<'create' | 'list' | 'tests'>();

  activeView: 'create' | 'list' | 'tests' = 'create';

  navigateTo(view: 'create' | 'list' | 'tests') {
    this.activeView = view;
    this.viewChanged.emit(view);
  }
}
