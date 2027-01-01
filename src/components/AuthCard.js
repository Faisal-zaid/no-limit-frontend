"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export function AuthCard({ title, subtitle, children, footer }) {
  return (
    <main className="flex flex-1 items-center justify-center bg-brand-soft px-4 py-10">
      <div className="card w-full max-w-md p-6 shadow-sm sm:p-8">
        <Link href="/" className="mx-auto block w-16">
          <Image src="/images/nolimit-logo-trimmed.png" alt="No Limit Brands home" width={441} height={446} sizes="64px" className="h-auto w-full" />
        </Link>
        <div className="mt-4 mb-6 text-center">
          <h1 className="text-2xl font-bold text-ink">{title}</h1>
          <p className="mt-1 text-sm text-muted">{subtitle}</p>
        </div>
        {children}
        <p className="mt-6 text-center text-sm text-muted">{footer}</p>
      </div>
    </main>
  );
}

export function TextField({ id, label, ...input }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={id} required className="field" {...input} />
    </div>
  );
}

export function PasswordField({ id, label, ...input }) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <input id={id} name={id} type={visible ? "text" : "password"} required className="field pr-12" {...input} />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-r-xl text-muted hover:text-brand"
        >
          {visible ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
    </div>
  );
}
