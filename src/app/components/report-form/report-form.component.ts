import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../services/report.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { PatientInfo, Test, MedicalReport, Laboratory } from '../../models/report.model';

@Component({
  selector: 'app-report-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './report-form.component.html',
  styleUrls: ['./report-form.component.css']
})
export class ReportFormComponent implements OnInit {
  tests: Test[] = [];
  selectedTests: Test[] = [];
  editingReportId: string | null = null;

  patientInfo: PatientInfo = {
    firstName: '',
    ownerType: 'PATIENT',
    middleName: '',
    lastName: '',
    patientType: 'Mr.',
    age: '',
    gender: 'M',
    mobileNumber: '',
    vialId: '',
    refDoctor: '',
    clientName: '',
    clientCode: '',
    collectedOn: new Date(),
    registeredOn: new Date(),
    reportedOn: new Date(),
    sampleType: 'WB-EDTA',
    reqNo: ''
  };

  comments: string = '';

  laboratory: Laboratory = {
    companyName: 'Apex Diagnostic Centre',
    companyLogo: '',
    address: '123 Medical Street, Healthcare City, HC 12345',
    phoneNumber: '+1-800-123-4567',
    email: 'info@apexdiagnostics.com',
    labManagerName: 'Muhammad Khaled',
    labManagerTitle: 'LAB MANAGER',
    labManagerCode: '90010',
    mdName: 'G Saritha',
    mdTitle: 'MD PATHOLOGY,TSMC.NO',
    mdCode: '90010'
  };

  sampleTypes = ['WB-EDTA', 'Serum', 'Plasma', 'CSF', 'Urine'];
  genderOptions = [
    { value: 'M', label: 'Male' },
    { value: 'F', label: 'Female' },
    { value: 'Other', label: 'Other' }
  ];

  clientOptions = [
    { value: 'GREEN MEDICAL DIAGNOSTICS-CMLTSF460', label: 'GREEN MEDICAL DIAGNOSTICS-CMLTSF460', code: 'CMLTSF460' },
    { value: 'Apollo Diagnostics', label: 'Apollo Diagnostics', code: 'APOLLO001' },
    { value: 'Metropolis Healthcare', label: 'Metropolis Healthcare', code: 'METRO001' }
  ];

  constructor(
    private reportService: ReportService,
    private pdfService: PdfGeneratorService
  ) {}

  ngOnInit() {
    this.reportService.loadTests();
    this.reportService.getTests().subscribe(tests => {
      this.tests = tests;
    });
    this.generateReqNo();
    this.generateVialId();
  }

  generateReqNo() {
    this.patientInfo.reqNo = this.reportService.generateReqNo();
  }

  generateVialId() {
    this.patientInfo.vialId = this.reportService.generateUniqueId('VIAL');
  }

  onClientChange(event: any) {
    const selectedClient = this.clientOptions.find(c => c.value === event.target.value);
    if (selectedClient) {
      this.patientInfo.clientName = selectedClient.value;
      this.patientInfo.clientCode = selectedClient.code;
    }
  }

  addTestToReport(test: Test) {
  const existingTest = this.selectedTests.find(t => t.id === test.id);
  if (!existingTest) {
    let subTests = [...(test.subTests || [])];

    // If test has no sub-tests but has main test values, create a virtual sub-test
    if ((!subTests || subTests.length === 0) && test.method && test.unit && test.biologicalReferenceInterval) {
      subTests = [{
        id: `${test.id}-main`,
        name: test.name,
        method: test.method,
        observedValue: '',
        unit: test.unit,
        biologicalReferenceInterval: test.biologicalReferenceInterval
      }];
    }

    // Deep copy the test with empty observed values
    const testCopy: Test = {
      ...test,
      subTests: subTests.map(st => ({
        ...st,
        observedValue: ''
      }))
    };
    this.selectedTests.push(testCopy);
  }
}

  isTestSelected(test: Test): boolean {
    return this.selectedTests.some(selected => selected.id === test.id);
  }

  removeTestFromReport(testId: string) {
    this.selectedTests = this.selectedTests.filter(t => t.id !== testId);
  }

  updateSubTestValue(testIndex: number, subTestIndex: number, value: string) {
    if (this.selectedTests[testIndex] && this.selectedTests[testIndex].subTests[subTestIndex]) {
      this.selectedTests[testIndex].subTests[subTestIndex].observedValue = value;
    }
  }

  validateForm(): boolean {
    if (!this.patientInfo.firstName || !this.patientInfo.lastName) {
      alert('First Name and Last Name are mandatory');
      return false;
    }

    if (!this.patientInfo.age || !this.patientInfo.gender) {
      alert('Please fill: Age and Gender');
      return false;
    }

    if (this.selectedTests.length === 0) {
      alert('Please select at least one test');
      return false;
    }

    return true;
  }

  saveReport() {
    if (!this.validateForm()) {
      return;
    }

    const report: MedicalReport = {
      id: this.editingReportId || this.reportService.generateUniqueId('REPORT'),
      patientInfo: { ...this.patientInfo },
      tests: [...this.selectedTests],
      comments: this.comments || undefined,
      createdDate: new Date()
    };

    if (this.editingReportId) {
      this.reportService.updateReport(this.editingReportId, report);
      alert('Report updated successfully!');
      this.editingReportId = null;
      this.resetForm();
    } else {
      this.reportService.createReport(report);
      alert('Report created successfully!');
      this.resetForm();
    }
  }

  generatePDF() {
    if (!this.validateForm()) {
      return;
    }

    const report: MedicalReport = {
      id: this.editingReportId || this.reportService.generateUniqueId('REPORT'),
      patientInfo: { ...this.patientInfo },
      tests: [...this.selectedTests],
      comments: this.comments || undefined,
      createdDate: new Date()
    };

    this.pdfService.generateReportPDF(report, this.laboratory);
  }

  printReport() {
    if (!this.validateForm()) {
      return;
    }

    const report: MedicalReport = {
      id: this.editingReportId || this.reportService.generateUniqueId('REPORT'),
      patientInfo: { ...this.patientInfo },
      tests: [...this.selectedTests],
      comments: this.comments || undefined,
      createdDate: new Date()
    };

    this.pdfService.generateReportPrint(report, this.laboratory);
  }
  parseFloat(value: string): number {
    return parseFloat(value);
  }
  resetForm() {
    this.patientInfo = {
      firstName: '',
      ownerType: 'PATIENT',
      middleName: '',
      lastName: '',
      patientType: 'Mr.',
      age: '',
      gender: 'M',
      mobileNumber: '',
      vialId: '',
      refDoctor: '',
      clientName: '',
      clientCode: '',
      collectedOn: new Date(),
      registeredOn: new Date(),
      reportedOn: new Date(),
      sampleType: 'WB-EDTA',
      reqNo: ''
    };
    this.comments = '';
    this.selectedTests = [];
    this.editingReportId = null;
    this.generateReqNo();
    this.generateVialId();
  }

  loadReportForEditing(reportId: string) {
    const report = this.reportService.getReportById(reportId);
    if (report) {
      this.patientInfo = { ...report.patientInfo };
      this.selectedTests = report.tests.map(t => ({ ...t, subTests: t.subTests.map(st => ({ ...st })) }));
      this.comments = report.comments || '';
      this.editingReportId = reportId;
      window.scrollTo(0, 0);
    }
  }
}
