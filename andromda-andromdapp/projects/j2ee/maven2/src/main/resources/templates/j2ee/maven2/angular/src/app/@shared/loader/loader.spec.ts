import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Loader } from './loader';

describe('Loader', () => {
  let fixture: ComponentFixture<Loader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Loader],
    }).compileComponents();

    fixture = TestBed.createComponent(Loader);
    fixture.detectChanges();
  });

  it('should not be visible by default', () => {
    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.loader-overlay')).toBeNull();
  });

  it('should be visible when loading', () => {
    fixture.componentRef.setInput('isLoading', true);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.loader-overlay')).not.toBeNull();
  });

  it('should not display a message by default', () => {
    fixture.componentRef.setInput('isLoading', true);
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.loader-message')).toBeNull();
  });

  it('should display specified message', () => {
    fixture.componentRef.setInput('isLoading', true);
    fixture.componentRef.setInput('message', 'testing');
    fixture.detectChanges();

    const element: HTMLElement = fixture.nativeElement;
    expect(element.querySelector('.loader-message')?.textContent?.trim()).toBe('testing');
  });
});
