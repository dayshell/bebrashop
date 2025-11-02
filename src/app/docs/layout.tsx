import { DocsLayout, type DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import type { ReactNode } from "react";
import Image from "next/image";
import { baseOptions, linkItems } from "@/app/layout.config";

type TreeType = DocsLayoutProps["tree"];

const customTree: TreeType = {
  name: "Docs",
  children: [
    {
      type: "page",
      name: "BEBRA",
      url: "/docs",
      icon: <Image src="/yukitale.png" alt="bebra" width={20} height={20} />,
    },
    {
      type: "page",
      name: "Refund Policy",
      url: "/docs/refund",
      icon: <Image src="/yukitale.png" alt="Refund Policy" width={20} height={20} />,
    },
    {
      type: "page",
      name: "API",
      url: "/docs/api",
      icon: <Image src="/yukitale.png" alt="bebra" width={20} height={20} />,
    },

    {
      type: "separator",
      name: "Exchanges",
    },

    {
      type: "folder",
      name: "Yukitale",
      icon: <Image src="/yukitale.png" alt="Yukitale" width={20} height={20} />,
      index: {
        type: "page",
        name: "Yukitale",
        url: "/docs/Exchanges/Yukitale",
        icon: <Image src="/yukitale.png" alt="Yukitale" width={20} height={20} />,
      },
      children: [
        {
          type: "page",
          name: "Yukitale 1",
          url: "/docs/Exchanges/Yukitale/yukitale-1",
          icon: <Image src="/yukitale1.png" alt="Yukitale 1" width={20} height={20} />,
        },
        {
          type: "page",
          name: "Yukitale 2",
          url: "/docs/Exchanges/Yukitale/yukitale-2",
          icon: <Image src="/yukitale2.png" alt="Yukitale 2" width={20} height={20} />,
        },
        {
          type: "page",
          name: "Yellow",
          url: "/docs/Exchanges/Yukitale/yellow",
          icon: <Image src="/yukitale3.png" alt="Yellow" width={20} height={20} />,
        },
      ],
    },

    {
      type: "page",
      name: "Bitrealm",
      url: "/docs/Exchanges/Bitrealm",
      icon: <Image src="/yukitale.png" alt="Bitrealm" width={20} height={20} />,
    },
    {
      type: "page",
      name: "Codono",
      url: "/docs/Exchanges/Bitrealm2",
      icon: <Image src="/yukitale.png" alt="Codono" width={20} height={20} />,
    },
    {
      type: "page",
      name: "Bizzan",
      url: "/docs/Exchanges/Bitrealm3",
      icon: <Image src="/yukitale.png" alt="Bizzan" width={20} height={20} />,
    },
    {
      type: "page",
      name: "BTC-Alpha",
      url: "/docs/Exchanges/Bitrealm4",
      icon: <Image src="/yukitale.png" alt="BTC-Alpha" width={20} height={20} />,
    },
  ],
};

const docsOptions: DocsLayoutProps = {
  ...baseOptions,
  tree: customTree,
  links: [linkItems[linkItems.length - 1]],
  sidebar: {
    tabs: false,
  },
};

export default function Layout({ children }: { children: ReactNode }) {
  return <DocsLayout {...docsOptions}>{children}</DocsLayout>;
}
