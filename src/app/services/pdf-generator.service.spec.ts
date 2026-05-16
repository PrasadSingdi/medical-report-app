// Generated/Updated per .github/TEST_CASE_SKILL.md
import { fakeAsync, TestBed, tick } from '@angular/core/testing';
import { PdfGeneratorService } from './pdf-generator.service';
import { MedicalReport, Laboratory } from '../models/report.model';

describe('PdfGeneratorService', () => {
  let service: PdfGeneratorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PdfGeneratorService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should generate report HTML and download it', () => {
    const downloadSpy = spyOn<any>(service, 'downloadHTML');
    const report: MedicalReport = {
      id: 'R1',
      patientInfo: {
        firstName: 'John',
        middleName: 'A',
        lastName: 'Doe',
        patientType: 'Mr.',
        age: '35',
        gender: 'M',
        mobileNumber: '1234567890',
        vialId: 'V1',
        refDoctor: 'Dr. X',
        clientName: 'Client',
        clientCode: 'C1',
        collectedOn: new Date(),
        registeredOn: new Date(),
        reportedOn: new Date(),
        sampleType: 'WB-EDTA',
        reqNo: 'REQ1'
      },
      tests: [],
      createdDate: new Date()
    };
    const lab: Laboratory = {
      companyName: 'Lab',
      companyLogo: '',
      address: '123 Street',
      phoneNumber: '123',
      email: 'info@lab.com',
      labManagerName: 'Manager',
      labManagerTitle: 'Title',
      labManagerCode: '123',
      mdName: 'Dr. MD',
      mdTitle: 'MD',
      mdCode: '456'
    };

    service.generateReportPDF(report, lab);

    expect(downloadSpy).toHaveBeenCalled();
    const [html, fileName] = downloadSpy.calls.mostRecent().args;
    expect(html).toContain('Medical Report - Mr. John A Doe');
    expect(fileName).toContain('Report_John_Doe_');
  });

  it('should render report results, range indicators, comments, and string dates', () => {
    const downloadSpy = spyOn<any>(service, 'downloadHTML');
    const report: MedicalReport = {
      id: 'R3',
      patientInfo: {
        firstName: 'Lee', middleName: '', lastName: 'Kim', patientType: 'Other', age: '45', gender: 'Other',
        mobileNumber: '', vialId: 'V3', refDoctor: '', clientName: 'Hospital', clientCode: 'H1',
        collectedOn: '2024-01-01T10:00:00' as any, registeredOn: new Date(), reportedOn: new Date(),
        sampleType: 'Serum', reqNo: 'REQ3'
      },
      tests: [{
        id: 'T3', name: 'CBC', category: 'HAEMATOLOGY', subTests: [
          { id: 'S1', name: 'Low', method: 'M', observedValue: '10', unit: 'u', biologicalReferenceInterval: { min: '12', max: '16', unit: 'u' } },
          { id: 'S2', name: 'High', method: 'M', observedValue: '18', unit: 'u', biologicalReferenceInterval: { min: '12', max: '16', unit: 'u' } },
          { id: 'S3', name: 'Normal', method: 'M', observedValue: '14', unit: 'u', biologicalReferenceInterval: { min: '12', max: '16', unit: 'u' } },
          { id: 'S4', name: 'Missing', method: 'M', observedValue: '', unit: 'u', biologicalReferenceInterval: { min: '12', max: '16', unit: 'u' } }
        ]
      }],
      comments: 'Sample comment', createdDate: new Date()
    };
    const lab: Laboratory = {
      companyName: 'Lab', companyLogo: '', address: '1 Main St', phoneNumber: '1', email: 'lab@example.test',
      labManagerName: 'Manager', labManagerTitle: 'Lab manager', labManagerCode: '1', mdName: 'Doctor', mdTitle: 'MD', mdCode: '2'
    };

    service.generateReportPDF(report, lab);

    const html = downloadSpy.calls.mostRecent().args[0] as string;
    expect(html).toContain('Sample comment');
    expect(html).toContain('color: #d32f2f');
    expect(html).toContain('color: #f57c00');
    expect(html).toContain('Missing');
    expect(html).toContain('N/A');
  });

  it('should download generated HTML through a temporary anchor', () => {
    const appendSpy = spyOn(document.body, 'appendChild').and.callThrough();
    const removeSpy = spyOn(document.body, 'removeChild').and.callThrough();
    const clickSpy = spyOn(HTMLAnchorElement.prototype, 'click');

    (service as any).downloadHTML('<p>report</p>', 'report.html');

    const anchor = appendSpy.calls.mostRecent().args[0] as HTMLAnchorElement;
    expect(anchor.download).toBe('report.html');
    expect(anchor.href).toContain('data:text/html;charset=utf-8');
    expect(clickSpy).toHaveBeenCalled();
    expect(removeSpy).toHaveBeenCalledWith(anchor);
  });

  it('should open print window and invoke print', fakeAsync(() => {
    const report: MedicalReport = {
      id: 'R2',
      patientInfo: {
        firstName: 'Jane',
        middleName: '',
        lastName: 'Doe',
        patientType: 'Miss',
        age: '30',
        gender: 'F',
        mobileNumber: '1234567890',
        vialId: 'V2',
        refDoctor: 'Dr. Y',
        clientName: 'Client',
        clientCode: 'C2',
        collectedOn: new Date('2024-01-01T10:00:00'),
        registeredOn: new Date('2024-01-01T10:00:00'),
        reportedOn: new Date('2024-01-01T10:00:00'),
        sampleType: 'WB-EDTA',
        reqNo: 'REQ2'
      },
      tests: [],
      createdDate: new Date()
    };
    const lab: Laboratory = {
      companyName: 'Lab',
      companyLogo: '',
      address: '123 Street',
      phoneNumber: '123',
      email: 'info@lab.com',
      labManagerName: 'Manager',
      labManagerTitle: 'Title',
      labManagerCode: '123',
      mdName: 'Dr. MD',
      mdTitle: 'MD',
      mdCode: '456'
    };

    const printSpy = jasmine.createSpy('print');
    const focusSpy = jasmine.createSpy('focus');
    const writeSpy = jasmine.createSpy('write');
    const closeSpy = jasmine.createSpy('close');
    spyOn(window, 'open').and.returnValue({
      document: { write: writeSpy, close: closeSpy },
      focus: focusSpy,
      print: printSpy
    } as any);

    service.generateReportPrint(report, lab);
    tick(500);

    expect(writeSpy).toHaveBeenCalled();
    expect(closeSpy).toHaveBeenCalled();
    expect(focusSpy).toHaveBeenCalled();
    expect(printSpy).toHaveBeenCalled();
  }));
});
