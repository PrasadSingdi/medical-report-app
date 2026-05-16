import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../services/report.service';
import { Test, SubTest, BiologicalReferenceInterval } from '../../models/report.model';

@Component({
  selector: 'app-test-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './test-management.component.html',
  styleUrls: ['./test-management.component.css']
})
export class TestManagementComponent implements OnInit {
  tests: Test[] = [];
  selectedTest: Test | null = null;
  showNewTestForm = false;
  showNewSubTestForm = false;

  newTest: Partial<Test> = {
    name: '',
    category: '',
    method: '',
    unit: '',
    biologicalReferenceInterval: {
      min: '',
      max: '',
      unit: ''
    },
    subTests: []
  };

  newSubTest: Partial<SubTest> = {
    name: '',
    method: '',
    unit: '',
    observedValue: '',
    biologicalReferenceInterval: {
      min: '',
      max: '',
      unit: ''
    }
  };

  constructor(private reportService: ReportService) {}

  ngOnInit() {
    this.reportService.loadTests();
    this.reportService.getTests().subscribe(tests => {
      this.tests = tests;
    });
  }

  selectTest(test: Test) {
    this.selectedTest = { ...test };
  }

  createNewTest() {
    if (!this.newTest.name || !this.newTest.category) {
      alert('Please fill in test name and category');
      return;
    }

    const test: Test = {
      id: this.reportService.generateUniqueId('TEST'),
      name: this.newTest.name as string,
      category: this.newTest.category as string,
      subTests: []
    };

    this.reportService.createTest(test);
    this.newTest = { name: '', category: '', subTests: [] };
    this.showNewTestForm = false;
    alert('Test created successfully!');
  }

  updateTest() {
    if (!this.selectedTest) return;

    this.reportService.updateTest(this.selectedTest.id, this.selectedTest);
    this.selectedTest = null;
    alert('Test updated successfully!');
  }

  deleteTest(testId: string) {
    if (confirm('Are you sure you want to delete this test?')) {
      this.reportService.deleteTest(testId);
      alert('Test deleted successfully!');
    }
  }

  addSubTest() {
    if (!this.selectedTest || !this.newSubTest.name || !this.newSubTest.biologicalReferenceInterval) {
      alert('Please fill in sub-test details');
      return;
    }

    const subTest: SubTest = {
      id: this.reportService.generateUniqueId('SUBTEST'),
      name: this.newSubTest.name as string,
      method: this.newSubTest.method || '',
      observedValue: '',
      unit: this.newSubTest.unit as string,
      biologicalReferenceInterval: this.newSubTest.biologicalReferenceInterval as BiologicalReferenceInterval
    };

    if (!this.selectedTest.subTests) {
      this.selectedTest.subTests = [];
    }

    this.selectedTest.subTests.push(subTest);
    this.newSubTest = {
      name: '',
      method: '',
      unit: '',
      observedValue: '',
      biologicalReferenceInterval: { min: '', max: '', unit: '' }
    };
    this.showNewSubTestForm = false;
  }

  updateSubTest(subTestId: string, updatedSubTest: SubTest) {
    if (!this.selectedTest) return;
    this.reportService.updateSubTest(this.selectedTest.id, subTestId, updatedSubTest);
  }

  deleteSubTest(subTestId: string) {
    if (!this.selectedTest) return;
    if (confirm('Are you sure you want to delete this sub-test?')) {
      this.reportService.deleteSubTest(this.selectedTest.id, subTestId);
      // Update local selected test
      this.selectedTest.subTests = this.selectedTest.subTests.filter(st => st.id !== subTestId);
    }
  }

  saveSubTestEdit(subTest: SubTest) {
    if (!this.selectedTest) return;
    this.updateSubTest(subTest.id, subTest);
    alert('Sub-test updated!');
  }

  cancelEdit() {
    this.selectedTest = null;
  }

  resetSubTestForm() {
    this.newSubTest = {
      name: '',
      method: '',
      unit: '',
      observedValue: '',
      biologicalReferenceInterval: { min: '', max: '', unit: '' }
    };
    this.showNewSubTestForm = false;
  }
}
