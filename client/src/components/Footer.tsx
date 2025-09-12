import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-card-foreground" data-testid="text-company-name">
              The Look
            </h3>
            <p className="text-sm text-muted-foreground" data-testid="text-company-description">
              Premium fashion and accessories for the modern lifestyle. Quality crafted, sustainably made.
            </p>
          </div>

          {/* Shop Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground" data-testid="text-shop-heading">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/new" data-testid="link-footer-new">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">New Arrivals</span>
                </Link>
              </li>
              <li>
                <Link href="/clothing" data-testid="link-footer-clothing">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Clothing</span>
                </Link>
              </li>
              <li>
                <Link href="/accessories" data-testid="link-footer-accessories">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Accessories</span>
                </Link>
              </li>
              <li>
                <Link href="/sale" data-testid="link-footer-sale">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Sale</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground" data-testid="text-service-heading">Customer Service</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" data-testid="link-footer-contact">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Contact Us</span>
                </Link>
              </li>
              <li>
                <Link href="/shipping" data-testid="link-footer-shipping">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Shipping Info</span>
                </Link>
              </li>
              <li>
                <Link href="/returns" data-testid="link-footer-returns">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Returns</span>
                </Link>
              </li>
              <li>
                <Link href="/size-guide" data-testid="link-footer-size-guide">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Size Guide</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="font-semibold text-card-foreground" data-testid="text-company-heading">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" data-testid="link-footer-about">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">About Us</span>
                </Link>
              </li>
              <li>
                <Link href="/careers" data-testid="link-footer-careers">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Careers</span>
                </Link>
              </li>
              <li>
                <Link href="/privacy" data-testid="link-footer-privacy">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Privacy Policy</span>
                </Link>
              </li>
              <li>
                <Link href="/terms" data-testid="link-footer-terms">
                  <span className="text-muted-foreground hover:text-card-foreground transition-colors">Terms of Service</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-card-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground" data-testid="text-copyright">
            © 2024 The Look. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-sm text-muted-foreground">Secure payments powered by</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">VISA</span>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">MC</span>
              <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">AMEX</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}