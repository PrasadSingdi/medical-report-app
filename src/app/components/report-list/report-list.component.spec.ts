// Generated/Updated per .github/TEST_CASE_SKILL.md
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ReportListComponent } from './report-list.component';
import { ReportService } from '../../services/report.service';
import { PdfGeneratorService } from '../../services/pdf-generator.service';
import { MedicalReport, Laboratory } from '../../models/report.model';

describe('ReportListComponent', () => {
  let component: ReportListComponent;
  let fixture: ComponentFixture<ReportListComponent>;
  let reportService: jasmine.SpyObj<ReportService>;
  let pdfService: jasmine.SpyObj<PdfGeneratorService>;

  const sampleReports: MedicalReport[] = [
    {
      id: 'R1',
      patientInfo: {
        firstName: 'Jane',
        middleName: '',
        lastName: 'Doe',
        patientType: 'Miss',
        age: '28',
        gender: 'F',
        mobileNumber: '9999999999',
        vialId: 'VIAL-1',
        refDoctor: '',
        clientName: '',
        clientCode: '',
        collectedOn: new Date(),
        registeredOn: new Date(),
        reportedOn: new Date(),
        sampleType: 'WB-EDTA',
        reqNo: ''
      },
      tests: [],
      comments: '',
      createdDate: new Date()
    }
  ];

  beforeEach(async () => {
    reportService = jasmine.createSpyObj('ReportService', ['getReports', 'deleteReport']);
    pdfService = jasmine.createSpyObj('PdfGeneratorService', ['generateReportPDF', 'generateReportPrint']);

    reportService.getReports.and.returnValue(of(sampleReports));

    await TestBed.configureTestingModule({
      imports: [ReportListComponent],
      providers: [
        { provide: ReportService, useValue: reportService },
        { provide: PdfGeneratorService, useValue: pdfService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ReportListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load reports on init', () => {
    component.ngOnInit();
    expect(component.reports).toEqual(sampleReports);
  });

  it('should download a report', () => {
    const report = sampleReports[0];
    component.downloadReport(report);
    expect(pdfService.generateReportPDF).toHaveBeenCalledWith(report, component.laboratory);
  });

  it('should print a report', () => {
    const report = sampleReports[0];
    component.printReport(report);
    expect(pdfService.generateReportPrint).toHaveBeenCalledWith(report, component.laboratory);
  });

  it('should delete report when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    spyOn(window, 'alert');

    component.deleteReport('R1');

    expect(reportService.deleteReport).toHaveBeenCalledWith('R1');
    expect(window.alert).toHaveBeenCalledWith('Report deleted successfully!');
  });

  it('should not delete report when cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.deleteReport('R1');
    expect(reportService.deleteReport).not.toHaveBeenCalled();
  });

  it('should format date values correctly', () => {
    const formatted = component.formatDate(new Date('2024-01-01T10:00:00')); 
    expect(formatted).toContain('2024');
    expect(component.formatDate('2024-01-01T10:00:00')).toContain('2024');
  });

  it('should log when editReport is requested', () => {
    spyOn(console, 'log');
    component.editReport('R1');
    expect(console.log).toHaveBeenCalledWith('Edit report:', 'R1');
  });
});
