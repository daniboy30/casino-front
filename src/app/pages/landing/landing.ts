import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    RouterLink,
    AsyncPipe
  ],
  templateUrl: './landing.html',
})
export class Landing {
  user$;

  constructor(private auth: AuthService) {
    this.user$ = this.auth.userChanges$;
    this.auth.fetchMe().subscribe();
  }
}
