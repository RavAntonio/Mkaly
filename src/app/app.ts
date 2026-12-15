import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { CATEGORIES, GALLERY, IMAGES, MENU_PRODUCTS, RESTAURANT, type GalleryImage, type MenuCategory } from './content';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly categories = CATEGORIES;
  protected readonly images = IMAGES;
  protected readonly gallery = GALLERY;
  protected readonly restaurant = RESTAURANT;
  protected readonly currentYear = new Date().getFullYear();
  protected activeCategory: MenuCategory = 'Burgers';
  protected mobileMenuOpen = false;
  protected scrolled = false;
  protected lightboxIndex: number | null = null;
  private revealObserver?: IntersectionObserver;

  protected get visibleProducts() {
    return MENU_PRODUCTS.filter((product) => product.category === this.activeCategory);
  }

  protected get lightboxPhoto(): GalleryImage | null {
    return this.lightboxIndex === null ? null : this.gallery[this.lightboxIndex];
  }

  protected formatPrice(price: number): string {
    return `${new Intl.NumberFormat('fr-FR').format(price)} Ar`;
  }

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window)) return;
    document.documentElement.classList.add('reveal-ready');
    this.revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          this.revealObserver?.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12 });
    document.querySelectorAll('.section-heading, .manifesto-copy, .detail-block')
      .forEach((element) => this.revealObserver?.observe(element));
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
  }

  protected selectCategory(category: MenuCategory): void {
    this.activeCategory = category;
  }

  protected toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  @HostListener('window:scroll')
  protected updateScrollState(): void {
    this.scrolled = window.scrollY > 24;
  }

  protected closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex = index;
    document.body.classList.add('lightbox-open');
  }

  protected closeLightbox(): void {
    this.lightboxIndex = null;
    document.body.classList.remove('lightbox-open');
  }

  protected previousPhoto(event: Event): void {
    event.stopPropagation();
    this.lightboxIndex = (this.lightboxIndex! - 1 + this.gallery.length) % this.gallery.length;
  }

  protected nextPhoto(event: Event): void {
    event.stopPropagation();
    this.lightboxIndex = (this.lightboxIndex! + 1) % this.gallery.length;
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    this.closeLightbox();
    this.closeMobileMenu();
  }

  @HostListener('document:keydown.arrowleft')
  protected onArrowLeft(): void {
    if (this.lightboxIndex !== null) this.lightboxIndex = (this.lightboxIndex - 1 + this.gallery.length) % this.gallery.length;
  }

  @HostListener('document:keydown.arrowright')
  protected onArrowRight(): void {
    if (this.lightboxIndex !== null) this.lightboxIndex = (this.lightboxIndex + 1) % this.gallery.length;
  }
}
