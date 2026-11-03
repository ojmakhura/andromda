import { Pipe, PipeTransform, SecurityContext } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

/**
 * Strips unsafe content (scripts, event handlers, javascript: urls) from HTML.
 * Never use bypassSecurityTrustHtml for content that can come from users.
 */
@Pipe({
    name: 'sanitizeHtml'
})
export class SanitizeHtml implements PipeTransform {

    constructor(private sanitizer: DomSanitizer){}

    transform(_html: string | null | undefined): string | null {
        return this.sanitizer.sanitize(SecurityContext.HTML, _html ?? null);
    }
}
