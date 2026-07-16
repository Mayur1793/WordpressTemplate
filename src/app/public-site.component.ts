import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TemplateModel, PageData } from './models';
import { templates } from './template-data';

@Component({
   standalone: true,
    selector: 'app-public-site',
    imports: [CommonModule, RouterModule],
    templateUrl: './public-site.component.html',
    styleUrls: ['./public-site.component.css']
})
export class PublicSiteComponent implements OnInit {
  siteData?: PageData;
  templateName = 'Published Site';

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const templateId = params['id'] as string | undefined;
      if (!templateId) {
        this.router.navigate(['/']);
        return;
      }

      const saved = localStorage.getItem(`builder.site.${templateId}`);
      if (!saved) {
        this.router.navigate(['/']);
        return;
      }

      try {
        this.siteData = JSON.parse(saved);
      } catch {
        this.router.navigate(['/']);
        return;
      }

      const template = templates.find((item) => item.id === templateId);
      if (template) {
        this.templateName = template.name;
      }
    });
  }
}
