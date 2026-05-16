import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Test, SubTest, PatientInfo, MedicalReport } from '../models/report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private reportsSubject = new BehaviorSubject<MedicalReport[]>([]);

  private testsSubject = new BehaviorSubject<Test[]>([
    {
      id: 'CBP-001',
      name: 'Complete Blood Picture (CBP)',
      category: 'HAEMATOLOGY',
      subTests: [
        {
          id: 'HB-001',
          name: 'HAEMOGLOBIN',
          method: 'Photometry/Non-cyanmethhaemoglobin',
          observedValue: '',
          unit: 'gm%',
          biologicalReferenceInterval: {
            min: '12.0',
            max: '15.0',
            unit: 'gm%',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'RBC-001',
          name: 'RBC Count',
          method: 'Electrical Impedence',
          observedValue: '',
          unit: 'millions/cumm',
          biologicalReferenceInterval: {
            min: '3.8',
            max: '4.8',
            unit: 'millions/cumm',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'WBC-001',
          name: 'WBC Count',
          method: 'Electrical Impedence',
          observedValue: '',
          unit: 'cells/cumm',
          biologicalReferenceInterval: {
            min: '4000',
            max: '11000',
            unit: 'cells/cumm',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'PC-001',
          name: 'PLATELET COUNT',
          method: 'Electrical Impedence',
          observedValue: '',
          unit: 'lakhs/cumm',
          biologicalReferenceInterval: {
            min: '1.5',
            max: '4.5',
            unit: 'lakhs/cumm',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'PCV-001',
          name: 'Packed Cell Volume (PCV)',
          method: 'Cum.RBC Pulse Hight detection',
          observedValue: '',
          unit: '%',
          biologicalReferenceInterval: {
            min: '40',
            max: '50',
            unit: '%',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'MCV-001',
          name: 'MCV',
          method: 'Calculated',
          observedValue: '',
          unit: 'fL',
          biologicalReferenceInterval: {
            min: '80',
            max: '100',
            unit: 'fL',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'MCH-001',
          name: 'MCH',
          method: 'Calculated',
          observedValue: '',
          unit: 'pg',
          biologicalReferenceInterval: {
            min: '27',
            max: '33',
            unit: 'pg',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        },
        {
          id: 'MCHC-001',
          name: 'M C H C',
          method: 'Calculated',
          observedValue: '',
          unit: 'g/dL',
          biologicalReferenceInterval: {
            min: '32.0',
            max: '34.0',
            unit: 'g/dL',
            isGenderSpecific: false,
            applicableGender: 'Both'
          }
        }
      ]
    }
  ]);

  public reports$ = this.reportsSubject.asObservable();
  public tests$ = this.testsSubject.asObservable();

  constructor() {
    this.loadFromLocalStorage();
  }

  // Reports CRUD operations
  getReports(): Observable<MedicalReport[]> {
    return this.reports$;
  }

  getReportById(id: string): MedicalReport | undefined {
    return this.reportsSubject.value.find(r => r.id === id);
  }

  createReport(report: MedicalReport): void {
    const reports = [...this.reportsSubject.value, report];
    this.reportsSubject.next(reports);
    this.saveToLocalStorage();
  }

  updateReport(reportId: string, updatedReport: MedicalReport): void {
    const reports = this.reportsSubject.value.map(r => r.id === reportId ? updatedReport : r);
    this.reportsSubject.next(reports);
    this.saveToLocalStorage();
  }

  deleteReport(reportId: string): void {
    const reports = this.reportsSubject.value.filter(r => r.id !== reportId);
    this.reportsSubject.next(reports);
    this.saveToLocalStorage();
  }

  // Tests CRUD operations
  getTests(): Observable<Test[]> {
    return this.tests$;
  }

  createTest(test: Test): void {
    const tests = [...this.testsSubject.value, test];
    this.testsSubject.next(tests);
    this.saveTestsToLocalStorage();
  }

  updateTest(testId: string, updatedTest: Test): void {
    const tests = this.testsSubject.value.map(t => t.id === testId ? updatedTest : t);
    this.testsSubject.next(tests);
    this.saveTestsToLocalStorage();
  }

  deleteTest(testId: string): void {
    const tests = this.testsSubject.value.filter(t => t.id !== testId);
    this.testsSubject.next(tests);
    this.saveTestsToLocalStorage();
  }

  // Sub-test CRUD operations
  updateSubTest(testId: string, subTestId: string, updatedSubTest: SubTest): void {
    const tests = this.testsSubject.value.map(test => {
      if (test.id === testId) {
        const updatedSubTests = test.subTests.map(subTest =>
          subTest.id === subTestId ? updatedSubTest : subTest
        );
        return { ...test, subTests: updatedSubTests };
      }
      return test;
    });
    this.testsSubject.next(tests);
    this.saveTestsToLocalStorage();
  }

  deleteSubTest(testId: string, subTestId: string): void {
    const tests = this.testsSubject.value.map(test => {
      if (test.id === testId) {
        const filteredSubTests = test.subTests.filter(subTest => subTest.id !== subTestId);
        return { ...test, subTests: filteredSubTests };
      }
      return test;
    });
    this.testsSubject.next(tests);
    this.saveTestsToLocalStorage();
  }

  // Local Storage persistence
  private saveToLocalStorage(): void {
    try {
      localStorage.setItem('medical-reports', JSON.stringify(this.reportsSubject.value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }

  private saveTestsToLocalStorage(): void {
    try {
      localStorage.setItem('laboratory-tests', JSON.stringify(this.testsSubject.value));
    } catch (error) {
      console.error('Error saving tests to localStorage:', error);
    }
  }

  private loadFromLocalStorage(): void {
    try {
      const reportsData = localStorage.getItem('medical-reports');
      if (reportsData) {
        const reports = JSON.parse(reportsData);
        this.reportsSubject.next(reports);
      }

      const testsData = localStorage.getItem('laboratory-tests');
      if (testsData) {
        const tests = JSON.parse(testsData);
        this.testsSubject.next(tests);
      }
      // If no tests in localStorage, keep the default tests initialized above
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }

  // Utility functions
  generateUniqueId(prefix: string): string {
    return `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  generateReqNo(): string {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 8).toUpperCase();
    return `${random}${timestamp}`;
  }
}
