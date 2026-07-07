import Link from "next/link";
import { Boxes, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-100 bg-slate-50">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white">
              <Boxes className="h-5 w-5" />
            </span>
            <span className="text-lg">
              VendorDeals<span className="text-primary-600">.in</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-slate-600">
            The fastest way to find trusted suppliers and compare quotes for
            your business requirements.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-slate-900">Company</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link href="/" className="hover:text-primary-600">About</Link></li>
            <li><Link href="/" className="hover:text-primary-600">Privacy Policy</Link></li>
            <li><Link href="/" className="hover:text-primary-600">Terms</Link></li>
            <li><Link href="/" className="hover:text-primary-600">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-slate-900">Platform</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link href="/submit-rfq" className="hover:text-primary-600">Submit RFQ</Link></li>
            <li><Link href="/suppliers" className="hover:text-primary-600">Supplier Directory</Link></li>
            <li><Link href="/become-supplier" className="hover:text-primary-600">Become a Supplier</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-sm font-semibold text-slate-900">Get in touch</h4>
          <ul className="space-y-3 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary-600" />
              <a href="mailto:hello@vendordeals.in" className="hover:text-primary-600">
                hello@vendordeals.in
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Linkedin className="h-4 w-4 text-primary-600" />
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary-600">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-100 py-6">
        <p className="container text-center text-xs text-slate-500">
          © {year} VendorDeals.in. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
