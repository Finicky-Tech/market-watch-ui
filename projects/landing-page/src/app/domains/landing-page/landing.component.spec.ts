import { ComponentFixture, TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Landing } from './landing.component';

describe('Landing', () => {
  let fixture: ComponentFixture<Landing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should send account links to the configured app origin', () => {
    const links = fixture.nativeElement.querySelectorAll('a') as NodeListOf<HTMLAnchorElement>;

    expect(links[0].href).toBe(
      new URL('/auth/signup', environment.marketWatchAppOrigin).href,
    );
    expect(links[1].href).toBe(
      new URL('/auth/signin', environment.marketWatchAppOrigin).href,
    );
  });
});
