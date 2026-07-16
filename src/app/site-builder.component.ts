import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { templates } from './template-data';
import { PageData, Section, SectionType, TemplateModel } from './models';

@Component({
   standalone: true,
    selector: 'app-site-builder',
    imports: [CommonModule, FormsModule, RouterModule, DragDropModule],
    templateUrl: './site-builder.component.html',
    styleUrls: ['./site-builder.component.css']
})
export class SiteBuilderComponent implements OnInit {
  selectedTemplate?: TemplateModel;
  pageData: PageData = this.emptyPageData();
  sectionTypes: SectionType[] = ['hero', 'about', 'feature', 'image', 'video', 'button'];
  fontOptions = ['Inter, system-ui, sans-serif', 'Poppins, system-ui, sans-serif', 'Roboto, system-ui, sans-serif', 'Georgia, serif'];
  publishUrl = '';
  saveMessage = '';
  showPublishPopup = false;
  publishedLink = '';
  copyStatus = '';
  showPreview = true;

  constructor(private route: ActivatedRoute, private router: Router) {}

  onLogoSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      this.pageData.header.logo = reader.result as string;
      this.saveMessage = 'Local logo loaded. Click Save to persist.';
    };
    reader.readAsDataURL(file);
  }

  clearLogo() {
    this.pageData.header.logo = '';
    this.saveMessage = 'Logo removed. Click Save to persist.';
  }

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const templateId = params['id'] as string | undefined;
      const storedTemplate = localStorage.getItem('builder.selectedTemplateId');
      const selectedId = templateId || storedTemplate;
      const storedData = selectedId ? localStorage.getItem(`builder.pageData.${selectedId}`) : null;

      if (selectedId) {
        this.loadTemplate(selectedId, storedData);
      }
    });
  }

  togglePreview() {
    this.showPreview = !this.showPreview;
  }

  loadTemplate(templateId: string, storedData: string | null) {
    this.selectedTemplate = templates.find((template) => template.id === templateId);
    if (!this.selectedTemplate) {
      this.router.navigate(['/']);
      return;
    }

    localStorage.setItem('builder.selectedTemplateId', this.selectedTemplate.id);

    if (storedData) {
      try {
        this.pageData = JSON.parse(storedData);
        // ensure every section has styles
        this.pageData.sections.forEach((s) => this.ensureSectionStyles(s));
        const published = localStorage.getItem(`builder.site.${this.selectedTemplate.id}`);
        if (published) {
          this.publishUrl = `${window.location.origin}/site/${this.selectedTemplate.id}`;
        }
        return;
      } catch {
      }
    }

    this.pageData = JSON.parse(JSON.stringify(this.selectedTemplate.config));
    // normalize styles for template sections
    this.pageData.sections.forEach((s) => this.ensureSectionStyles(s));
    const published = localStorage.getItem(`builder.site.${this.selectedTemplate.id}`);
    if (published) {
      this.publishUrl = `${window.location.origin}/site/${this.selectedTemplate.id}`;
    }
  }

  ensureSectionStyles(section: Section) {
    const defaults = {
      textColor: this.pageData?.theme?.textColor || '#0f172a',
      backgroundColor: '',
      fontSize: 16,
      fontFamily: this.pageData?.theme?.fontFamily || 'Inter, system-ui, sans-serif',
      bold: false,
      italic: false
    } as any;

    if (!section.styles) {
      section.styles = defaults;
      return;
    }

    section.styles.textColor = section.styles.textColor ?? defaults.textColor;
    section.styles.backgroundColor = section.styles.backgroundColor ?? defaults.backgroundColor;
    section.styles.fontSize = section.styles.fontSize ?? defaults.fontSize;
    section.styles.fontFamily = section.styles.fontFamily ?? defaults.fontFamily;
    section.styles.bold = section.styles.bold ?? defaults.bold;
    section.styles.italic = section.styles.italic ?? defaults.italic;
  }

  saveDraft() {
    if (!this.selectedTemplate) {
      return;
    }
    localStorage.setItem('builder.selectedTemplateId', this.selectedTemplate.id);
    localStorage.setItem(`builder.pageData.${this.selectedTemplate.id}`, JSON.stringify(this.pageData));
    this.saveMessage = 'Saved! Your changes are now stored for this template.';
  }

  emptyPageData(): PageData {
    return {
      theme: {
        primaryColor: '#1d4ed8',
        accentColor: '#f97316',
        backgroundColor: '#f8fafc',
        textColor: '#0f172a',
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      header: {
        logo: 'https://via.placeholder.com/160x40?text=Logo',
        title: 'Website Builder',
        subtitle: 'Pick a template and start editing the page.'
      },
      sections: []
    };
  }

  addSection(type: SectionType) {
    const newSection: Section = {
      id: `${type}-${Date.now()}`,
      type,
      title: 'New section heading',
      subtitle: 'Edit this text in the editor panel.',
      content: 'Replace this placeholder content with your own message.',
      imageUrl: 'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=900&q=80',
      buttonText: 'Click here',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      items: ['First item', 'Second item', 'Third item']
      ,
      styles: {
        textColor: this.pageData?.theme?.textColor || '#0f172a',
        backgroundColor: '',
        fontSize: 16,
        fontFamily: this.pageData?.theme?.fontFamily || 'Inter, system-ui, sans-serif',
        bold: false,
        italic: false
      }
    };
    this.pageData.sections.push(newSection);
  }

  getSectionStyles(section: Section) {
    const s = section.styles || {} as any;
    const styles: { [key: string]: string | null } = {};
    if (s.textColor) styles['color'] = s.textColor;
    if (s.backgroundColor) styles['background-color'] = s.backgroundColor;
    if (s.fontSize) styles['font-size'] = `${s.fontSize}px`;
    if (s.fontFamily) styles['font-family'] = s.fontFamily;
    styles['font-weight'] = s.bold ? '700' : '400';
    styles['font-style'] = s.italic ? 'italic' : 'normal';
    return styles;
  }

  removeSection(index: number) {
    this.pageData.sections.splice(index, 1);
  }

  moveSection(index: number, direction: number) {
    const target = index + direction;
    if (target < 0 || target >= this.pageData.sections.length) {
      return;
    }
    const section = this.pageData.sections[index];
    this.pageData.sections[index] = this.pageData.sections[target];
    this.pageData.sections[target] = section;
  }

  dropSection(event: CdkDragDrop<Section[]>) {
    if (!this.pageData || !this.pageData.sections) return;
    moveItemInArray(this.pageData.sections, event.previousIndex, event.currentIndex);
  }

  updateTheme() {
  }

  updateHeader() {
  }

  updateSection() {
  }

  trackBySection(index: number, section: Section) {
    return section.id;
  }

  publishSite() {
    if (!this.selectedTemplate) {
      return;
    }
    localStorage.setItem('builder.selectedTemplateId', this.selectedTemplate.id);
    localStorage.setItem(`builder.pageData.${this.selectedTemplate.id}`, JSON.stringify(this.pageData));
    localStorage.setItem(`builder.site.${this.selectedTemplate.id}`, JSON.stringify(this.pageData));
    this.publishUrl = `${window.location.origin}/site/${this.selectedTemplate.id}`;
    this.publishedLink = this.publishUrl;
    this.copyStatus = '';
    this.showPublishPopup = true;
    this.saveMessage = 'Published! The public preview link is ready.';
  }

  async copyLink() {
    if (!this.publishedLink) {
      return;
    }
    try {
      await navigator.clipboard.writeText(this.publishedLink);
      this.copyStatus = 'Copied!';
    } catch {
      this.copyStatus = 'Copy failed. Please copy manually.';
    }
  }

  closePublishPopup() {
    this.showPublishPopup = false;
  }
}
