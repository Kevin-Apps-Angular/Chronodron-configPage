import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-signin-form',
  styleUrl: './signin-form.css',
  templateUrl: './signin-form.html',
})
export class SigninForm { }
