// Generated/Updated per .github/TEST_CASE_SKILL.md
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should change activeView and emit event', () => {
    let emittedView: 'create' | 'list' | 'tests' | undefined;
    component.viewChanged.subscribe(view => emittedView = view);

    component.navigateTo('list');

    expect(component.activeView).toBe('list');
    expect(emittedView).toBe('list');
  });
});
