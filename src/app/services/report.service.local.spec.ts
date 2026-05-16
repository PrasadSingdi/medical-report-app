// Generated/Updated per .github/TEST_CASE_SKILL.md
import { TestBed } from '@angular/core/testing';
import { ReportService } from './report.service.local';
import { MedicalReport, Test, SubTest } from '../models/report.model';

describe('ReportService (local)', () => {
  let service: ReportService;
  let storageGetSpy: jasmine.Spy;
  let storageSetSpy: jasmine.Spy;

  beforeEach(() => {
    storageGetSpy = spyOn(localStorage, 'getItem').and.returnValue(null);
    storageSetSpy = spyOn(localStorage, 'setItem').and.callFake(() => null);

    TestBed.configureTestingModule({});
    service = TestBed.inject(ReportService);
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should expose tests observable with default tests', () => {
    service.getTests().subscribe(tests => {
      expect(tests.length).toBeGreaterThan(0);
    });
  });

  it('should create, update, and delete a report', () => {
    const report: MedicalReport = {
      id: 'R-1',
      patientInfo: {
        firstName: 'John',
        middleName: '',
        lastName: 'Doe',
        patientType: 'Mr.',
        age: '35',
        gender: 'M',
        mobileNumber: '',
        vialId: 'V1',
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
      createdDate: new Date()
    };

    service.createReport(report);
    expect(service.getReportById('R-1')).toEqual(report);

    const updatedReport = { ...report, comments: 'Updated' };
    service.updateReport(report.id, updatedReport);
    expect(service.getReportById(report.id)?.comments).toBe('Updated');

    service.deleteReport(report.id);
    expect(service.getReportById(report.id)).toBeUndefined();
    expect(storageSetSpy).toHaveBeenCalled();
  });

  it('should create, update, and delete tests', () => {
    const test: Test = { id: 'T-1', name: 'My Test', category: 'Cat', subTests: [] };
    service.createTest(test);
    service.updateTest(test.id, { ...test, name: 'Updated Test' });
    service.deleteTest(test.id);
    expect(storageSetSpy).toHaveBeenCalled();
  });

  it('should save and load local storage data safely', () => {
    const report: MedicalReport = {
      id: 'R-stored', patientInfo: { firstName: 'A', lastName: 'B', patientType: 'Mr.', age: '20', gender: 'M', vialId: 'V', refDoctor: '', clientName: '', clientCode: '', collectedOn: new Date(), registeredOn: new Date(), reportedOn: new Date(), sampleType: 'Serum', reqNo: 'Q' }, tests: [], createdDate: new Date()
    };
    const test: Test = { id: 'T-stored', name: 'Stored', category: 'C', subTests: [] };
    storageGetSpy.and.callFake(key => key === 'medical-reports' ? JSON.stringify([report]) : JSON.stringify([test]));
    (service as any).loadFromLocalStorage();
    service.getReports().subscribe(reports => {
      expect(reports[0].id).toBe(report.id);
      expect(reports[0].patientInfo.firstName).toBe(report.patientInfo.firstName);
    });
    service.getTests().subscribe(tests => expect(tests[0].id).toBe(test.id));
  });

  it('should log when local storage loading fails', () => {
    storageGetSpy.and.throwError('storage unavailable');
    const errorSpy = spyOn(console, 'error');
    (service as any).loadFromLocalStorage();
    expect(errorSpy).toHaveBeenCalled();
  });

  it('should log when report or test persistence fails', () => {
    storageSetSpy.and.throwError('storage unavailable');
    const errorSpy = spyOn(console, 'error');
    const report: MedicalReport = {
      id: 'R-error', patientInfo: { firstName: 'A', lastName: 'B', patientType: 'Mr.', age: '20', gender: 'M', vialId: 'V', refDoctor: '', clientName: '', clientCode: '', collectedOn: new Date(), registeredOn: new Date(), reportedOn: new Date(), sampleType: 'Serum', reqNo: 'Q' }, tests: [], createdDate: new Date()
    };
    service.createReport(report);
    service.createTest({ id: 'T-error', name: 'Test', category: 'C', subTests: [] });
    expect(errorSpy).toHaveBeenCalledTimes(2);
  });

  it('should retain other reports when updating one report', () => {
    const first: MedicalReport = { id: 'R-first', patientInfo: {} as any, tests: [], createdDate: new Date() };
    const second: MedicalReport = { id: 'R-second', patientInfo: {} as any, tests: [], createdDate: new Date() };
    service.createReport(first);
    service.createReport(second);
    service.updateReport(first.id, { ...first, comments: 'updated' });
    expect(service.getReportById(second.id)).toEqual(second);
  });

  it('should generate unique ids and request numbers', () => {
    const uniqueId = service.generateUniqueId('X');
    expect(uniqueId).toContain('X-');

    const reqNo = service.generateReqNo();
    expect(reqNo).toMatch(/[A-Z0-9]+/);
  });
});
