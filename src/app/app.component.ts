import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
     standalone: true,
    selector: 'app-root',
    imports: [RouterOutlet],
    template: '<router-outlet></router-outlet>',
    styles: [
        ':host { display: block; min-height: 100vh; background: #eef2ff; font-family: Inter, system-ui, sans-serif; }'
    ]
})
export class AppComponent {
}
