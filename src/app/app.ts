import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageBar } from './shared/components/language-bar/language-bar';

@Component({
  imports: [RouterOutlet, LanguageBar],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Chronodron');
}
