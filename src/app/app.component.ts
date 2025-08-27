import { Component, Inject } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LoginService } from './login.service';
import { catchError, map, tap } from 'rxjs/operators';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  error = 'No error';
  showerror = false;
  constructor(
    // Returns user name or throws an error
    @Inject(LoginService) private readonly service: Observable<string>
  ) {}

  login() {
    this.service
      .pipe(
        tap((val) => console.log),
        catchError((err) => {
          this.error = err;
          this.showerror = true;
          setTimeout(() => {
            this.showerror = false;
          }, 5000);
          return of(null);
        })
      )
      .subscribe();
  }
}
