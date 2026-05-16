import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { Test, SubTest, MedicalReport } from '../models/report.model';
import { API_BASE_URL } from '../api-config';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private readonly api = API_BASE_URL;
  private reportsSubject = new BehaviorSubject<MedicalReport[]>([]);
  private testsSubject = new BehaviorSubject<Test[]>([]);
  public reports$ = this.reportsSubject.asObservable();
  public tests$ = this.testsSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadReports(): void { this.refreshReports(); }
  loadTests(): void { this.refreshTests(); }

  getReports(): Observable<MedicalReport[]> { return this.reports$; }
  getReportById(id: string): MedicalReport | undefined { return this.reportsSubject.value.find(report => report.id === id); }
  createReport(report: MedicalReport): void { this.http.post<MedicalReport>(`${this.api}/reports`, report).subscribe(() => this.refreshReports()); }
  updateReport(id: string, report: MedicalReport): void { this.http.put<MedicalReport>(`${this.api}/reports/${encodeURIComponent(id)}`, report).subscribe(() => this.refreshReports()); }
  deleteReport(id: string): void { this.http.delete<void>(`${this.api}/reports/${encodeURIComponent(id)}`).subscribe(() => this.refreshReports()); }
  getTests(): Observable<Test[]> { return this.tests$; }
  createTest(test: Test): void { this.http.post<Test>(`${this.api}/tests`, test).subscribe(() => this.refreshTests()); }
  updateTest(id: string, test: Test): void { this.http.put<Test>(`${this.api}/tests/${encodeURIComponent(id)}`, test).subscribe(() => this.refreshTests()); }
  deleteTest(id: string): void { this.http.delete<void>(`${this.api}/tests/${encodeURIComponent(id)}`).subscribe(() => this.refreshTests()); }
  updateSubTest(testId: string, subTestId: string, updated: SubTest): void {
    const test = this.testsSubject.value.find(item => item.id === testId);
    if (test) this.updateTest(testId, { ...test, subTests: test.subTests.map(item => item.id === subTestId ? updated : item) });
  }
  deleteSubTest(testId: string, subTestId: string): void {
    const test = this.testsSubject.value.find(item => item.id === testId);
    if (test) this.updateTest(testId, { ...test, subTests: test.subTests.filter(item => item.id !== subTestId) });
  }
  generateUniqueId(prefix: string): string { return `${prefix}-${crypto.randomUUID()}`; }
  generateReqNo(): string { return `REQ-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`; }

  private refreshReports(): void { this.http.get<MedicalReport[]>(`${this.api}/reports`).subscribe(reports => this.reportsSubject.next(reports)); }
  private refreshTests(): void { this.http.get<Test[]>(`${this.api}/tests`).subscribe(tests => this.testsSubject.next(tests)); }
}
