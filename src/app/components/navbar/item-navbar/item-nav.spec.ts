import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemNav } from './item-navbar';

describe('ItemNav', () => {
  let component: ItemNav;
  let fixture: ComponentFixture<ItemNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ItemNav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
