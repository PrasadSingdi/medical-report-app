// Generated/Updated per .github/TEST_CASE_SKILL.md
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ReportService } from './report.service';
import { API_BASE_URL } from '../api-config';
import { MedicalReport, SubTest, Test as LabTest } from '../models/report.model';

describe('ReportService', () => {
  let service: ReportService;
  let http: HttpTestingController;
  const report: MedicalReport = {
    id: 'R-1',
    patientInfo: {
      firstName: 'Ava', lastName: 'Jones', patientType: 'Miss', age: '30', gender: 'F',
      vialId: 'V-1', refDoctor: '', clientName: '', clientCode: '', collectedOn: new Date(),
      registeredOn: new Date(), reportedOn: new Date(), sampleType: 'Serum', reqNo: 'REQ-1'
    },
    tests: [], createdDate: new Date()
  };
  const labTest: LabTest = { id: 'T-1', name: 'CBC', category: 'HAEMATOLOGY', subTests: [] };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ReportService);
    http.expectOne(`${API_BASE_URL}/reports`).flush([]);
    http.expectOne(`${API_BASE_URL}/tests`).flush([]);
  });

  afterEach(() => http.verify());

  it('should expose reports through getReports', () => {
    let actual: MedicalReport[] = [];
    service.getReports().subscribe(value => actual = value);
    expect(actual).toEqual([]);
  });

  it('should create reports and refresh the report list', () => {
    service.createReport(report);
    http.expectOne({ method: 'POST', url: `${API_BASE_URL}/reports` }).flush(report);
    http.expectOne(`${API_BASE_URL}/reports`).flush([report]);
    expect(service.getReportById(report.id)).toEqual(report);
  });

  it('should return report by id and return undefined when absent', () => {
    service.createReport(report);
    http.expectOne({ method: 'POST', url: `${API_BASE_URL}/reports` }).flush(report);
    http.expectOne(`${API_BASE_URL}/reports`).flush([report]);
    expect(service.getReportById(report.id)).toEqual(report);
    expect(service.getReportById('missing')).toBeUndefined();
  });

  it('should update report and refresh the report list', () => {
    service.updateReport(report.id, report);
    const request = http.expectOne(`${API_BASE_URL}/reports/${report.id}`);
    expect(request.request.method).toBe('PUT');
    request.flush(report);
    http.expectOne(`${API_BASE_URL}/reports`).flush([report]);
  });

  it('should delete report and refresh the report list', () => {
    service.deleteReport(report.id);
    const request = http.expectOne(`${API_BASE_URL}/reports/${report.id}`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
    http.expectOne(`${API_BASE_URL}/reports`).flush([]);
  });

  it('should expose tests through getTests', () => {
    let actual: LabTest[] = [];
    service.getTests().subscribe(value => actual = value);
    expect(actual).toEqual([]);
  });

  it('should create test and refresh the catalogue', () => {
    service.createTest(labTest);
    const request = http.expectOne(`${API_BASE_URL}/tests`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body.id).toBe(labTest.id);
    request.flush(labTest);
    http.expectOne(`${API_BASE_URL}/tests`).flush([labTest]);
  });

  it('should update test and refresh the catalogue', () => {
    service.updateTest(labTest.id, labTest);
    const request = http.expectOne(`${API_BASE_URL}/tests/${labTest.id}`);
    expect(request.request.method).toBe('PUT');
    request.flush(labTest);
    http.expectOne(`${API_BASE_URL}/tests`).flush([labTest]);
  });

  it('should delete test and refresh the catalogue', () => {
    service.deleteTest(labTest.id);
    const request = http.expectOne(`${API_BASE_URL}/tests/${labTest.id}`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
    http.expectOne(`${API_BASE_URL}/tests`).flush([]);
  });

  it('should update sub-test through the test endpoint when test exists', () => {
    const subTest: SubTest = { id: 'S-1', name: 'Hgb', method: 'Photo', observedValue: '', unit: 'g/dL', biologicalReferenceInterval: { min: '12', max: '16', unit: 'g/dL' } };
    const otherSubTest: SubTest = { ...subTest, id: 'S-2', name: 'WBC' };
    const existing = { ...labTest, subTests: [subTest, otherSubTest] };
    service.updateTest(labTest.id, existing);
    http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/tests/${labTest.id}` }).flush(existing);
    http.expectOne(`${API_BASE_URL}/tests`).flush([existing]);
    service.updateSubTest(labTest.id, subTest.id, { ...subTest, name: 'Hemoglobin' });
    const request = http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/tests/${labTest.id}` });
    expect(request.request.body.subTests.map((item: SubTest) => item.name)).toEqual(['Hemoglobin', 'WBC']);
    request.flush(existing);
    http.expectOne(`${API_BASE_URL}/tests`).flush([existing]);
  });

  it('should ignore updateSubTest when the test does not exist', () => {
    service.updateSubTest('missing', 'sub', {} as SubTest);
    expect(http.match(`${API_BASE_URL}/tests/missing`).length).toBe(0);
  });

  it('should delete sub-test through the test endpoint when test exists', () => {
    const subTest: SubTest = { id: 'S-1', name: 'Hgb', method: 'Photo', observedValue: '', unit: 'g/dL', biologicalReferenceInterval: { min: '12', max: '16', unit: 'g/dL' } };
    const existing = { ...labTest, subTests: [subTest] };
    service.updateTest(labTest.id, existing);
    http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/tests/${labTest.id}` }).flush(existing);
    http.expectOne(`${API_BASE_URL}/tests`).flush([existing]);
    service.deleteSubTest(labTest.id, subTest.id);
    const request = http.expectOne({ method: 'PUT', url: `${API_BASE_URL}/tests/${labTest.id}` });
    expect(request.request.body.subTests).toEqual([]);
    request.flush(existing);
    http.expectOne(`${API_BASE_URL}/tests`).flush([existing]);
  });

  it('should ignore deleteSubTest when the test does not exist', () => {
    service.deleteSubTest('missing', 'sub');
    expect(http.match(`${API_BASE_URL}/tests/missing`).length).toBe(0);
  });

  it('should generate a unique prefixed id and request number', () => {
    expect(service.generateUniqueId('REPORT')).toMatch(/^REPORT-/);
    expect(service.generateReqNo()).toMatch(/^REQ-[A-Z0-9]+-[A-Z0-9]{6}$/);
  });
});
