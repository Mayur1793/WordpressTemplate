import { PageData, TemplateModel } from './models';

export const templates: TemplateModel[] = [
    {
        id: 'business-template',
        name: 'Business Website',
        description: 'Professional homepage for startups, agencies and small companies.',
        thumbnail: 'https://via.placeholder.com/320x180/1d4ed8/ffffff?text=Business+Site',
        config: {
            theme: {
                primaryColor: '#1d4ed8',
                accentColor: '#f97316',
                backgroundColor: '#f8fafc',
                textColor: '#0f172a',
                fontFamily: 'Inter, system-ui, sans-serif'
            },
            header: {
                logo: 'https://via.placeholder.com/160x40?text=Logo',
                title: 'Business Landing Page',
                subtitle: 'Create a polished business website with easy editing.',
                layout: {
                    direction: 'row',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                },
               
            },
            sections: [
                {
                    id: 'hero-1',
                    type: 'hero',
                    title: 'Build trust with a modern professional website',
                    subtitle: 'A simple page builder layout built on Angular and JSON-driven rendering.',
                    buttonText: 'Get Started',
                    styles: {
                        textColor: '#0f172a',
                        backgroundColor: '',
                        fontSize: 18,
                        fontFamily: 'Inter, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                },
                {
                    id: 'feature-1',
                    type: 'feature',
                    title: 'Modern features',
                    content: 'Choose a theme, edit content, add media, and change the layout from the editor.',
                    items: ['Fast deployment', 'Editable sections', 'Live preview'],
                    styles: {
                        textColor: '#0f172a',
                        backgroundColor: '',
                        fontSize: 16,
                        fontFamily: 'Inter, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                },
                {
                    id: 'image-1',
                    type: 'image',
                    title: 'Featured work',
                    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
                    ,
                    styles: {
                        textColor: '#0f172a',
                        backgroundColor: '',
                        fontSize: 16,
                        fontFamily: 'Inter, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                }
            ]
        }
    },
    {
        id: 'portfolio-template',
        name: 'Portfolio Website',
        description: 'Creative portfolio layout for designers, photographers and freelancers.',
        thumbnail: 'https://via.placeholder.com/320x180/111827/ffffff?text=Portfolio+Site',
        config: {
            theme: {
                primaryColor: '#111827',
                accentColor: '#f59e0b',
                backgroundColor: '#ffffff',
                textColor: '#111827',
                fontFamily: 'Poppins, system-ui, sans-serif'
            },
            header: {
                logo: 'https://via.placeholder.com/160x40?text=Portfolio',
                title: 'Creative Portfolio',
                subtitle: 'Showcase your work with a clean and bold portfolio page.'
            },
            sections: [
                {
                    id: 'hero-2',
                    type: 'hero',
                    title: 'Design work that tells your story',
                    subtitle: 'Customize every section, add new content blocks, and publish your page configuration.',
                    buttonText: 'View Projects',
                    styles: {
                        textColor: '#111827',
                        backgroundColor: '',
                        fontSize: 18,
                        fontFamily: 'Poppins, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                },
                {
                    id: 'about-1',
                    type: 'about',
                    title: 'About the creator',
                    content: 'I help brands build memorable digital experiences with simple, responsive websites.',
                    items: ['Brand strategy', 'Visual design', 'Web development'],
                    styles: {
                        textColor: '#111827',
                        backgroundColor: '',
                        fontSize: 16,
                        fontFamily: 'Poppins, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                },
                {
                    id: 'video-1',
                    type: 'video',
                    title: 'Watch the process',
                    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                    styles: {
                        textColor: '#111827',
                        backgroundColor: '',
                        fontSize: 16,
                        fontFamily: 'Poppins, system-ui, sans-serif',
                        bold: false,
                        italic: false
                    }
                }
            ]
        }
    }
];
