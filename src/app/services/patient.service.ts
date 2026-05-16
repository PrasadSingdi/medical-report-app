import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PatientInfo } from '../models/report.model';
import { API_BASE_URL } from '../api-config';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private readonly endpoint = `${API_BASE_URL}/patients`;
  constructor(private http: HttpClient) {}
  getPatients(): Observable<PatientInfo[]> { return this.http.get<PatientInfo[]>(this.endpoint); }
  getPatient(id: string): Observable<PatientInfo> { return this.http.get<PatientInfo>(`${this.endpoint}/${encodeURIComponent(id)}`); }
  createPatient(patient: PatientInfo): Observable<PatientInfo> { return this.http.post<PatientInfo>(this.endpoint, patient); }
  updatePatient(id: string, patient: PatientInfo): Observable<PatientInfo> { return this.http.put<PatientInfo>(`${this.endpoint}/${encodeURIComponent(id)}`, patient); }
  deletePatient(id: string): Observable<void> { return this.http.delete<void>(`${this.endpoint}/${encodeURIComponent(id)}`); }
}
