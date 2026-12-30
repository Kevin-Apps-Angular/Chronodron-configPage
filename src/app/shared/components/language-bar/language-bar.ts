import { Component, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  imports: [],
  selector: 'app-language-bar',
  styleUrl: './language-bar.css',
  templateUrl: './language-bar.html',
})
export class LanguageBar {
  readonly translate = inject(TranslateService);

  toggleLanguage(): void {
    const nextLanguage =
      this.translate.currentLang() == 'pt-BR' ? 'en-US' : 'pt-BR';
    this.translate.use(nextLanguage);
  }
}
