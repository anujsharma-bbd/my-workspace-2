import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgxLib } from './ngx-lib';

describe('NgxLib', () => {
  let component: NgxLib;
  let fixture: ComponentFixture<NgxLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgxLib],
    }).compileComponents();

    fixture = TestBed.createComponent(NgxLib);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
