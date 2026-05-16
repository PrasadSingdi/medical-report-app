import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../../services/report.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { MedicalReport, Laboratory } from '../../models/report.model';

@Component({
  selector: 'app-report-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './report-list.component.html',
  styleUrls: ['./report-list.component.css']
})
export class ReportListComponent implements OnInit {
  reports: MedicalReport[] = [];

  laboratory: Laboratory = {
    companyName: 'Apex Diagnostic Centre',
    address: '123 Medical Complex, Health Street, City, State 12345',
    phoneNumber: '+1-800-MEDICAL',
    email: 'info@apexdiagnostic.com',
    labManagerName: 'Muhammad Khaled',
    labManagerTitle: 'LAB MANAGER',
    labManagerCode: '90010',
    mdName: 'G Saritha',
    mdTitle: 'MD PATHOLOGY,TSMC.NO',
    mdCode: '90010'
  };

  constructor(
    private reportService: ReportService,
    private pdfService: PdfGeneratorService
  ) {}

  ngOnInit() {
    this.reportService.loadReports();
    this.reportService.getReports().subscribe(reports => {
      this.reports = reports;
    });
  }

  downloadReport(report: MedicalReport) {
    this.pdfService.generateReportPDF(report, this.laboratory);
  }

  printReport(report: MedicalReport) {
    this.pdfService.generateReportPrint(report, this.laboratory);
  }

  deleteReport(reportId: string) {
    if (confirm('Are you sure you want to delete this report?')) {
      this.reportService.deleteReport(reportId);
      alert('Report deleted successfully!');
    }
  }

  editReport(reportId: string) {
    // Navigate to report form with edit mode
    // This would typically use Angular Router, but for now we'll emit an event
    // or use a service to communicate with the parent component
    console.log('Edit report:', reportId);
    // TODO: Implement navigation to edit form
  }

  formatDate(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString() + ' ' + d.toLocaleTimeString();
  }
}
