import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { AppSideNavOuterToolbarComponent } from './side-nav-outer-toolbar/side-nav-outer-toolbar.component';
import { AppFooterComponent } from './footer/footer.component';
import { AppUnauthenticatedContentComponent } from './unauthenticated-content/unauthenticated-content.component';

@NgModule({
  declarations: [
    AppComponent,
    AppSideNavOuterToolbarComponent,
    AppFooterComponent,
    AppUnauthenticatedContentComponent
  ],
  imports: [
    BrowserModule,
    RouterModule.forRoot([]) // Add your routes here
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
