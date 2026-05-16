// Generated/Updated per .github/TEST_CASE_SKILL.md
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { TestManagementComponent } from './test-management.component';
import { ReportService } from '../../services/report.service';
import { Test, SubTest } from '../../models/report.model';

describe('TestManagementComponent', () => {
  let component: TestManagementComponent;
  let fixture: ComponentFixture<TestManagementComponent>;
  let reportService: jasmine.SpyObj<ReportService>;

  const sampleTest: Test = {
    id: 'TEST-1',
    name: 'Sample Test',
    category: 'General',
    subTests: []
  };

  beforeEach(async () => {
    reportService = jasmine.createSpyObj('ReportService', [
      'getTests',
      'generateUniqueId',
      'createTest',
      'updateTest',
      'deleteTest',
      'updateSubTest',
      'deleteSubTest'
    ]);

    reportService.getTests.and.returnValue(of([sampleTest]));
    reportService.generateUniqueId.and.returnValue('SUBTEST-1');

    await TestBed.configureTestingModule({
      imports: [TestManagementComponent],
      providers: [{ provide: ReportService, useValue: reportService }]
    }).compileComponents();

    fixture = TestBed.createComponent(TestManagementComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load tests on init', () => {
    component.ngOnInit();
    expect(component.tests).toEqual([sampleTest]);
  });

  it('should select a test', () => {
    component.selectTest(sampleTest);
    expect(component.selectedTest).toEqual(sampleTest);
  });

  it('should not create a new test when required fields are missing', () => {
    spyOn(window, 'alert');
    component.newTest = { name: '', category: '' };

    component.createNewTest();

    expect(reportService.createTest).not.toHaveBeenCalled();
    expect(window.alert).toHaveBeenCalledWith('Please fill in test name and category');
  });

  it('should reject creation when the category is missing', () => {
    spyOn(window, 'alert');
    component.newTest = { name: 'Valid name', category: '' };
    component.createNewTest();
    expect(reportService.createTest).not.toHaveBeenCalled();
  });

  it('should create a new test when valid data is provided', () => {
    spyOn(window, 'alert');
    component.newTest = { name: 'New Test', category: 'General' };

    component.createNewTest();

    expect(reportService.createTest).toHaveBeenCalledWith(jasmine.objectContaining({ name: 'New Test', category: 'General' }));
    expect(component.newTest.name).toBe('');
    expect(component.showNewTestForm).toBeFalse();
    expect(window.alert).toHaveBeenCalledWith('Test created successfully!');
  });

  it('should update an existing test', () => {
    component.selectedTest = { ...sampleTest };
    component.updateTest();
    expect(reportService.updateTest).toHaveBeenCalledWith(sampleTest.id, sampleTest);
    expect(component.selectedTest).toBeNull();
  });

  it('should do nothing when updateTest has no selected test', () => {
    component.updateTest();
    expect(reportService.updateTest).not.toHaveBeenCalled();
  });

  it('should delete a test when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    spyOn(window, 'alert');

    component.deleteTest(sampleTest.id);

    expect(reportService.deleteTest).toHaveBeenCalledWith(sampleTest.id);
    expect(window.alert).toHaveBeenCalledWith('Test deleted successfully!');
  });

  it('should keep a test when deletion is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.deleteTest(sampleTest.id);
    expect(reportService.deleteTest).not.toHaveBeenCalled();
  });

  it('should add a new sub-test when selected test exists', () => {
    component.selectedTest = { ...sampleTest };
    component.newSubTest = {
      name: 'SubTest Name',
      method: 'Method A',
      unit: 'mg',
      biologicalReferenceInterval: { min: '1', max: '2', unit: 'mg' }
    };
    component.addSubTest();

    expect(component.selectedTest?.subTests.length).toBe(1);
    expect(component.newSubTest.name).toBe('');
    expect(component.showNewSubTestForm).toBeFalse();
  });

  it('should default an empty sub-test method and initialize missing sub-tests', () => {
    component.selectedTest = { ...sampleTest, subTests: undefined as any };
    component.newSubTest = { name: 'Count', unit: 'cells', biologicalReferenceInterval: { min: '1', max: '2', unit: 'cells' } };
    component.addSubTest();
    expect(component.selectedTest?.subTests[0].method).toBe('');
    expect(component.selectedTest?.subTests).toHaveSize(1);
  });

  it('should reject sub-test creation when the required data is missing', () => {
    spyOn(window, 'alert');
    component.selectedTest = { ...sampleTest, subTests: [] };
    component.newSubTest = { name: '', biologicalReferenceInterval: undefined };
    component.addSubTest();
    expect(component.selectedTest?.subTests).toEqual([]);
    expect(window.alert).toHaveBeenCalledWith('Please fill in sub-test details');
  });

  it('should update a sub-test when saveSubTestEdit is called', () => {
    spyOn(window, 'alert');
    component.selectedTest = { ...sampleTest, subTests: [{ id: 'SUB1', name: 'Sub', method: 'M', observedValue: '', unit: 'u', biologicalReferenceInterval: { min: '1', max: '2', unit: 'u' } }] };
    const updatedSubTest: SubTest = { ...component.selectedTest.subTests[0], name: 'Updated Sub' };

    component.saveSubTestEdit(updatedSubTest);

    expect(reportService.updateSubTest).toHaveBeenCalledWith(component.selectedTest.id, updatedSubTest.id, updatedSubTest);
    expect(window.alert).toHaveBeenCalledWith('Sub-test updated!');
  });

  it('should not update a sub-test when no test is selected', () => {
    component.updateSubTest('SUB1', {} as SubTest);
    expect(reportService.updateSubTest).not.toHaveBeenCalled();
  });

  it('should delete a sub-test when confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(true);
    component.selectedTest = { ...sampleTest, subTests: [{ id: 'SUB1', name: 'Sub', method: 'M', observedValue: '', unit: 'u', biologicalReferenceInterval: { min: '1', max: '2', unit: 'u' } }] };

    component.deleteSubTest('SUB1');

    expect(reportService.deleteSubTest).toHaveBeenCalledWith(component.selectedTest.id, 'SUB1');
    expect(component.selectedTest.subTests.length).toBe(0);
  });

  it('should keep a sub-test when deletion is cancelled', () => {
    spyOn(window, 'confirm').and.returnValue(false);
    component.selectedTest = { ...sampleTest, subTests: [{ id: 'SUB1', name: 'Sub', method: 'M', observedValue: '', unit: 'u', biologicalReferenceInterval: { min: '1', max: '2', unit: 'u' } }] };
    component.deleteSubTest('SUB1');
    expect(reportService.deleteSubTest).not.toHaveBeenCalled();
    expect(component.selectedTest.subTests).toHaveSize(1);
  });

  it('should not delete a sub-test when no test is selected', () => {
    component.deleteSubTest('SUB1');
    expect(reportService.deleteSubTest).not.toHaveBeenCalled();
  });

  it('should not save a sub-test edit when no test is selected', () => {
    component.saveSubTestEdit({} as SubTest);
    expect(reportService.updateSubTest).not.toHaveBeenCalled();
  });

  it('should cancel edit mode', () => {
    component.selectedTest = sampleTest;
    component.cancelEdit();
    expect(component.selectedTest).toBeNull();
  });

  it('should reset the sub-test form', () => {
    component.showNewSubTestForm = true;
    component.newSubTest = { name: 'x', method: 'y', unit: 'z', observedValue: '0', biologicalReferenceInterval: { min: '1', max: '2', unit: 'u' } };

    component.resetSubTestForm();

    expect(component.showNewSubTestForm).toBeFalse();
    expect(component.newSubTest.name).toBe('');
  });
});
