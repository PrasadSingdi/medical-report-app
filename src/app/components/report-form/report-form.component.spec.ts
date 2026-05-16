// Generated/Updated per .github/TEST_CASE_SKILL.md
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ReportFormComponent } from './report-form.component';
import { ReportService } from '../../services/report.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { Test as LabTest, MedicalReport } from '../../models/report.model';

describe('ReportFormComponent', () => {
  let component: ReportFormComponent;
  let fixture: ComponentFixture<ReportFormComponent>;
  let reportService: jasmine.SpyObj<ReportService>;
  let pdfService: jasmine.SpyObj<PdfGeneratorService>;

  const sampleTests: LabTest[] = [
    {
      id: 'T1',
      name: 'Complete Blood Picture',
      category: 'Hematology',
      subTests: [
        {
          id: 'ST1',
          name: 'Hemoglobin',
          method: 'Photometry',
          observedValue: '',
          unit: 'g/dL',
          biologicalReferenceInterval: {
            min: '12',
            max: '16',
            unit: 'g/dL',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        }
      ]
    }
  ];

  beforeEach(async () => {
    reportService = jasmine.createSpyObj('ReportService', [
      'getTests',
      'generateReqNo',
      'generateUniqueId',
      'createReport',
      'updateReport',
      'getReportById'
    ]);
    pdfService = jasmine.createSpyObj('PdfGeneratorService', ['generateReportPDF', 'generateReportPrint']);

    reportService.getTests.and.returnValue(of(sampleTests));
    reportService.generateReqNo.and.returnValue('REQ-123');
    reportService.generateUniqueId.and.returnValue('VIAL-123');

    await TestBed.configureTestingModule({
      imports: [ReportFormComponent],
      providers: [
        { provide: ReportService, useValue: reportService },
        { provide: PdfGeneratorService, useValue: pdfService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ReportFormComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should default the report recipient to the patient and allow hospital selection', () => {
    expect(component.patientInfo.ownerType).toBe('PATIENT');
    component.patientInfo.ownerType = 'HOSPITAL';
    expect(component.patientInfo.ownerType).toBe('HOSPITAL');
  });

  it('should initialize tests and request numbers on init', () => {
    component.ngOnInit();
    expect(component.tests).toEqual(sampleTests);
    expect(reportService.generateReqNo).toHaveBeenCalled();
    expect(reportService.generateUniqueId).toHaveBeenCalledWith('VIAL');
    expect(component.patientInfo.reqNo).toBe('REQ-123');
    expect(component.patientInfo.vialId).toBe('VIAL-123');
  });

  it('should update client info on client change', () => {
    component.onClientChange({ target: { value: 'Apollo Diagnostics' } });
    expect(component.patientInfo.clientName).toBe('Apollo Diagnostics');
    expect(component.patientInfo.clientCode).toBe('APOLLO001');
  });

  it('should leave client details unchanged for an unknown client', () => {
    component.patientInfo.clientName = 'Existing';
    component.patientInfo.clientCode = 'OLD';
    component.onClientChange({ target: { value: 'unknown' } });
    expect(component.patientInfo.clientName).toBe('Existing');
    expect(component.patientInfo.clientCode).toBe('OLD');
  });

  it('should add test to report and avoid duplicates', () => {
    component.addTestToReport(sampleTests[0]);
    expect(component.selectedTests.length).toBe(1);
    component.addTestToReport(sampleTests[0]);
    expect(component.selectedTests.length).toBe(1);
  });

  it('should add main sub-test when no subTests exist', () => {
    const testWithoutSubtests: LabTest = {
      id: 'T2',
      name: 'Quick Test',
      category: 'Basic',
      method: 'Manual',
      unit: 'mg/dL',
      biologicalReferenceInterval: {
        min: '5',
        max: '10',
        unit: 'mg/dL',
        isGenderSpecific: false,
        applicableGender: 'Both'
      },
      subTests: []
    } as LabTest;

    component.addTestToReport(testWithoutSubtests);
    expect(component.selectedTests.length).toBe(1);
    expect(component.selectedTests[0].subTests.length).toBe(1);
    expect(component.selectedTests[0].subTests[0].name).toBe('Quick Test');
  });

  it('should remove test from report', () => {
    component.selectedTests = [{ ...sampleTests[0] }];
    component.removeTestFromReport('T1');
    expect(component.selectedTests.length).toBe(0);
  });

  it('should update sub-test value when indexes are valid', () => {
    component.selectedTests = [{ ...sampleTests[0], subTests: sampleTests[0].subTests.map(subTest => ({ ...subTest, observedValue: '' })) }];
    component.updateSubTestValue(0, 0, '15');
    expect(component.selectedTests[0].subTests[0].observedValue).toBe('15');
  });

  it('should ignore sub-test value updates when the sub-test index is invalid', () => {
    component.selectedTests = [{ ...sampleTests[0], subTests: sampleTests[0].subTests.map(subTest => ({ ...subTest, observedValue: '' })) }];
    component.updateSubTestValue(0, 8, '15');
    expect(component.selectedTests[0].subTests[0].observedValue).toBe('');
  });

  it('should ignore sub-test value updates for invalid indexes', () => {
    component.selectedTests = [{ ...sampleTests[0] }];
    component.updateSubTestValue(9, 9, '15');
    expect(component.selectedTests[0].subTests[0].observedValue).toBe('');
  });

  it('should validate form only when required fields are present', () => {
    spyOn(window, 'alert');
    component.patientInfo.firstName = '';
    component.patientInfo.lastName = '';
    component.selectedTests = [];
    expect(component.validateForm()).toBeFalse();
    component.patientInfo.firstName = 'John';
    component.patientInfo.lastName = 'Doe';
    component.patientInfo.age = '35';
    component.patientInfo.gender = 'M';
    component.selectedTests = [{ ...sampleTests[0] }];
    expect(component.validateForm()).toBeTrue();
  });

  it('should reject missing age or gender', () => {
    spyOn(window, 'alert');
    component.patientInfo.firstName = 'A';
    component.patientInfo.lastName = 'B';
    component.patientInfo.age = '';
    expect(component.validateForm()).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('Please fill: Age and Gender');
  });

  it('should reject reports without selected tests', () => {
    spyOn(window, 'alert');
    component.patientInfo.firstName = 'A';
    component.patientInfo.lastName = 'B';
    component.patientInfo.age = '30';
    component.selectedTests = [];
    expect(component.validateForm()).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('Please select at least one test');
  });

  it('should reject a missing last name', () => {
    spyOn(window, 'alert');
    component.patientInfo.firstName = 'John';
    component.patientInfo.lastName = '';
    expect(component.validateForm()).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('First Name and Last Name are mandatory');
  });

  it('should create a new report when saveReport is called without editing', () => {
    spyOn(window, 'alert');
    reportService.generateUniqueId.and.returnValue('REPORT-1');
    component.patientInfo.firstName = 'John';
    component.patientInfo.lastName = 'Doe';
    component.patientInfo.age = '35';
    component.patientInfo.gender = 'M';
    component.selectedTests = [{ ...sampleTests[0] }];

    component.saveReport();

    expect(reportService.createReport).toHaveBeenCalled();
    expect(component.editingReportId).toBeNull();
    expect(window.alert).toHaveBeenCalledWith('Report created successfully!');
  });

  it('should skip saveReport when validation fails', () => {
    spyOn(component, 'validateForm').and.returnValue(false);
    component.saveReport();
    expect(reportService.createReport).not.toHaveBeenCalled();
    expect(reportService.updateReport).not.toHaveBeenCalled();
  });

  it('should update an existing report when editingReportId is set', () => {
    spyOn(window, 'alert');
    reportService.generateUniqueId.and.returnValue('REPORT-1');
    component.editingReportId = 'REPORT-1';
    component.patientInfo.firstName = 'Jane';
    component.patientInfo.lastName = 'Doe';
    component.patientInfo.age = '30';
    component.patientInfo.gender = 'F';
    component.selectedTests = [{ ...sampleTests[0] }];

    component.saveReport();

    expect(reportService.updateReport).toHaveBeenCalledWith('REPORT-1', jasmine.objectContaining({ patientInfo: jasmine.objectContaining({ firstName: 'Jane' }) }));
    expect(component.editingReportId).toBeNull();
    expect(window.alert).toHaveBeenCalledWith('Report updated successfully!');
  });

  it('should generate PDF only when form is valid', () => {
    spyOn(component, 'validateForm').and.returnValue(true);
    component.patientInfo.firstName = 'John';
    component.patientInfo.lastName = 'Doe';
    component.selectedTests = [{ ...sampleTests[0] }];

    component.generatePDF();
    expect(pdfService.generateReportPDF).toHaveBeenCalled();
  });

  it('should skip generatePDF when validation fails', () => {
    spyOn(component, 'validateForm').and.returnValue(false);
    component.generatePDF();
    expect(pdfService.generateReportPDF).not.toHaveBeenCalled();
  });

  it('should print report only when form is valid', () => {
    spyOn(component, 'validateForm').and.returnValue(true);
    component.patientInfo.firstName = 'John';
    component.patientInfo.lastName = 'Doe';
    component.selectedTests = [{ ...sampleTests[0] }];

    component.printReport();
    expect(pdfService.generateReportPrint).toHaveBeenCalled();
  });

  it('should skip printReport when validation fails', () => {
    spyOn(component, 'validateForm').and.returnValue(false);
    component.printReport();
    expect(pdfService.generateReportPrint).not.toHaveBeenCalled();
  });

  it('should parse float values correctly', () => {
    expect(component.parseFloat('12.34')).toBe(12.34);
  });

  it('should reset form values and regenerate IDs', () => {
    reportService.generateReqNo.and.returnValue('REQ-456');
    reportService.generateUniqueId.and.returnValue('VIAL-456');
    component.selectedTests = [{ ...sampleTests[0] }];
    component.patientInfo.firstName = 'Test';

    component.resetForm();

    expect(component.selectedTests.length).toBe(0);
    expect(component.patientInfo.firstName).toBe('');
    expect(component.patientInfo.reqNo).toBe('REQ-456');
    expect(component.patientInfo.vialId).toBe('VIAL-456');
  });

  it('should load report for editing when a report exists', () => {
    const report: MedicalReport = {
      id: 'REPORT-2',
      patientInfo: { ...component.patientInfo, firstName: 'Load', lastName: 'Test' },
      tests: [{ ...sampleTests[0] }],
      comments: 'Loaded',
      createdDate: new Date()
    };
    reportService.getReportById.and.returnValue(report);

    component.loadReportForEditing('REPORT-2');

    expect(component.editingReportId).toBe('REPORT-2');
    expect(component.patientInfo.firstName).toBe('Load');
    expect(component.comments).toBe('Loaded');
  });

  it('should leave the form unchanged when the requested report is missing', () => {
    reportService.getReportById.and.returnValue(undefined);
    component.patientInfo.firstName = 'Current';
    component.loadReportForEditing('missing');
    expect(component.patientInfo.firstName).toBe('Current');
    expect(component.editingReportId).toBeNull();
  });

  it('should default comments when a saved report has no comments', () => {
    const report: MedicalReport = { id: 'R-empty-comments', patientInfo: { ...component.patientInfo }, tests: [], createdDate: new Date() };
    reportService.getReportById.and.returnValue(report);
    component.loadReportForEditing(report.id);
    expect(component.comments).toBe('');
  });
});
