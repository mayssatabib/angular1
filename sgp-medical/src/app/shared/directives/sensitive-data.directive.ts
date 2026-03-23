import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { AuditService } from '../../core/services/audit.service';

@Directive({ selector: '[appSensitiveData]', standalone: true })
export class SensitiveDataDirective implements OnInit {
  @Input() appSensitiveData = true;  // true = masquer par défaut
  @Input() maskChar = '*';

  private originalText = '';
  private isVisible = false;

  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
    private authService: AuthService,
    private auditService: AuditService
  ) {}

  ngOnInit(): void {
    if (this.appSensitiveData && !this.authService.peutVoirDonneesSensibles()) {
      this.originalText = this.el.nativeElement.textContent;
      this.masquer();
    }
  }

  @HostListener('click')
  toggleVisibilite(): void {
    if (!this.authService.peutVoirDonneesSensibles()) return;
    if (!this.originalText) {
      this.originalText = this.el.nativeElement.textContent;
    }
    this.isVisible ? this.masquer() : this.afficher();
    this.isVisible = !this.isVisible;
    this.auditService.log('VIEW_SENSITIVE', this.el.nativeElement.dataset['patientId']);
  }

  private masquer(): void {
    const masked = this.maskChar.repeat(this.originalText.length);
    this.renderer.setProperty(this.el.nativeElement, 'textContent', masked);
    this.renderer.addClass(this.el.nativeElement, 'donnee-masquee');
  }

  private afficher(): void {
    this.renderer.setProperty(this.el.nativeElement, 'textContent', this.originalText);
    this.renderer.removeClass(this.el.nativeElement, 'donnee-masquee');
  }
}
