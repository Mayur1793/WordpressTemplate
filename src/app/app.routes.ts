import { Routes } from '@angular/router';
import { TemplateGalleryComponent } from './template-gallery.component';
import { SiteBuilderComponent } from './site-builder.component';
import { PublicSiteComponent } from './public-site.component';

export const routes: Routes = [
  { path: '', component: TemplateGalleryComponent },
  { path: 'builder/:id', component: SiteBuilderComponent },
  { path: 'site/:id', component: PublicSiteComponent },
  { path: '**', redirectTo: '' }
];
