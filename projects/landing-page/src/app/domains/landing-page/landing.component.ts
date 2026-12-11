import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.component.html',
})
export class Landing {
  readonly title = 'Welcome to Market Watch';
  readonly signUpUrl = new URL('/auth/signup', environment.marketWatchAppOrigin).href;
  readonly signInUrl = new URL('/auth/signin', environment.marketWatchAppOrigin).href;
}
