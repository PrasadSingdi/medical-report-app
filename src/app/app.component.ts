import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { ReportFormComponent } from './components/report-form/report-form.component';
import { ReportListComponent } from './components/report-list/report-list.component';
import { TestManagementComponent } from './components/test-management/test-management.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    SidebarComponent,
    ReportFormComponent,
    ReportListComponent,
    TestManagementComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Medical Report Generator';
  currentView: 'create' | 'list' | 'tests' = 'create';

  setView(view: 'create' | 'list' | 'tests') {
    this.currentView = view;
  }
}
