import { Component } from '@angular/core';

import { Router } from '@angular/router';
import { templates } from './template-data';

@Component({
  standalone: true,
    selector: 'app-template-gallery',
    imports: [],
    templateUrl: './template-gallery.component.html',
    styleUrls: ['./template-gallery.component.css']
})
export class TemplateGalleryComponent {
  templates = templates;

  constructor(private router: Router) {}

  selectTemplate(template: { id: string }) {
    localStorage.setItem('builder.selectedTemplateId', template.id);
    this.router.navigate(['/builder', template.id]);
  }
}
