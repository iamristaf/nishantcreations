import Image from "next/image";
import Link from "next/link";
import { Headphones, BookOpenCheck } from "lucide-react";
import type { ReactNode } from "react";

export function AuthPage({ title, description, children, access }: {
  title: string;
  description: string;
  children: ReactNode;
  access?: "login" | "signup";
}) {
  return (
    <div className="studio-container auth-page">
      <div className={access ? "auth-layout" : "auth-layout auth-layout-single"}>
        {access && (
          <aside className="auth-aside" aria-label="What you can do with your account">
            <Image src="/logo.png" width={56} height={56} alt="" className="rounded-xl" />
            <div>
              <p className="auth-studio-name">Nishant Creations</p>
              <p className="auth-aside-title">Your studio account</p>
              <ul>
                <li><BookOpenCheck size={19} aria-hidden="true" /> Follow your manuscript submissions</li>
                <li><Headphones size={19} aria-hidden="true" /> Get help and track support tickets</li>
              </ul>
            </div>
            <Link href="/explore">Browse the studio</Link>
          </aside>
        )}
        <div className="auth-main">
          <header>
            <h1>{title}</h1>
            <p>{description}</p>
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
