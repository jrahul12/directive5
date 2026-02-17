import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { CssDirective } from './directive/css.directive';
import { AdvanceCssDirective } from './directive/advance-css.directive';
import { CreditDirective } from './directive/credit.directive';

@NgModule({
  declarations: [
    AppComponent,
    CssDirective,
    AdvanceCssDirective,
    CreditDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
