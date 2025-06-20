import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommunitiesOverviewComponent } from './communities-overview.component';

describe('CommunitiesOverviewComponent', () => {
  let component: CommunitiesOverviewComponent;
  let fixture: ComponentFixture<CommunitiesOverviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommunitiesOverviewComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CommunitiesOverviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
