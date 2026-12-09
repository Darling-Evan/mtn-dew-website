"use client";

import { useEffect, useState } from "react";
import SiteImage from "@/components/SiteImage";
import { useRouter } from "next/navigation";
import AgeVerification from "@/components/AgeVerification";
import CatalogPage from "@/components/CatalogPage";
import { liquors } from "@/data/liquors";
import { isAgeVerified, rememberAgeVerification } from "@/lib/age";

export default function LiquorPage() {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState<boolean | null>(null);

  useEffect(() => {
    // Read browser-only storage after hydration so the initial HTML stays consistent.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsVerified(isAgeVerified());
  }, []);

  if (isVerified === null) {
    return <div className="min-h-screen bg-black" />;
  }

  if (!isVerified) {
    return (
      <AgeVerification
        onConfirm={() => {
          rememberAgeVerification();
          setIsVerified(true);
        }}
        onDecline={() => router.push("/flavors")}
      />
    );
  }

  return (
    <CatalogPage
      items={liquors}
      title="Mountain Dew Liquors"
      titleClassName="text-lime-400 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)] drop-shadow-[0_0_30px_rgba(34,197,94,0.6)]"
      logoSrc="/harddewlogo.png"
      logoAlt="Hard Dew Logo"
      logoClassName="relative w-96 h-48"
      borderColor="border-lime-400/20"
      showBackground={false}
      headerExtra={
        <a
          href="https://www.hardmountaindew.com/locate"
          target="_blank"
          rel="noopener noreferrer"
          className="block hover:opacity-50 transition-opacity"
        >
          <div className="relative w-96 h-48">
            <SiteImage
              src="/harddewlogo.png"
              alt="Hard Dew Logo"
              fill
              sizes="384px"
              className="object-contain"
              priority
            />
          </div>
        </a>
      }
      cardExtra={
        <div className="flex justify-center mb-6">
          <div className="relative w-28 h-28">
            <SiteImage
              src="/abv.png"
              alt="5% ABV"
              fill
              loading="eager"
              sizes="112px"
              className="object-contain"
            />
          </div>
        </div>
      }
    />
  );
}
