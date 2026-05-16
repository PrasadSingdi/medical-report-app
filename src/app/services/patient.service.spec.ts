// Generated/Updated per .github/TEST_CASE_SKILL.md
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PatientService } from './patient.service';
import { API_BASE_URL } from '../api-config';
import { PatientInfo } from '../models/report.model';

describe('PatientService', () => {
  let service: PatientService;
  let http: HttpTestingController;
  const patient: PatientInfo = {
    firstName: 'Ravi', lastName: 'Kumar', patientType: 'Mr.', age: '42', gender: 'M',
    vialId: 'V-1', refDoctor: '', clientName: '', clientCode: '', collectedOn: new Date(),
    registeredOn: new Date(), reportedOn: new Date(), sampleType: 'WB-EDTA', reqNo: 'REQ-1'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(PatientService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should call getPatients', () => {
    service.getPatients().subscribe(result => expect(result).toEqual([patient]));
    http.expectOne(`${API_BASE_URL}/patients`).flush([patient]);
  });

  it('should call getPatient for the requested id', () => {
    service.getPatient('p-1').subscribe(result => expect(result).toEqual(patient));
    http.expectOne(`${API_BASE_URL}/patients/p-1`).flush(patient);
  });

  it('should call createPatient with patient details', () => {
    service.createPatient(patient).subscribe(result => expect(result).toEqual(patient));
    const request = http.expectOne(`${API_BASE_URL}/patients`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(patient);
    request.flush(patient);
  });

  it('should call updatePatient with id and details', () => {
    service.updatePatient('p-1', patient).subscribe(result => expect(result).toEqual(patient));
    const request = http.expectOne(`${API_BASE_URL}/patients/p-1`);
    expect(request.request.method).toBe('PUT');
    request.flush(patient);
  });

  it('should call deletePatient', () => {
    service.deletePatient('p-1').subscribe();
    const request = http.expectOne(`${API_BASE_URL}/patients/p-1`);
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
  });
});
