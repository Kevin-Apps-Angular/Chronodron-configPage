import { Component } from '@angular/core';
import { SigninForm } from '../../components/signin-form/signin-form';

@Component({
  imports: [SigninForm],
  selector: 'app-signin',
  styleUrl: './signin.css',
  templateUrl: './signin.html',
})
export class Signin { }
