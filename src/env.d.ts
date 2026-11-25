/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly MICROCMS_SERVICE_DOMAIN: string;
	readonly MICROCMS_API_KEY: string;
	readonly MICROCMS_ARTICLE_SERVICE_DOMAIN?: string;
	readonly MICROCMS_ARTICLE_API_KEY?: string;
	readonly PUBLIC_GA_MEASUREMENT_ID?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}

interface Window {
	gtag?: (...args: unknown[]) => void;
}
