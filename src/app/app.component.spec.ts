// Generated/Updated per .github/TEST_CASE_SKILL.md
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let component: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
  });

  it('should create the app component', () => {
    expect(component).toBeTruthy();
  });

  it('should have the default title', () => {
    expect(component.title).toBe('Medical Report Generator');
  });

  it('should initialize currentView as create', () => {
    expect(component.currentView).toBe('create');
  });

  it('should update currentView when setView is called', () => {
    component.setView('list');
    expect(component.currentView).toBe('list');

    component.setView('tests');
    expect(component.currentView).toBe('tests');
  });
});
