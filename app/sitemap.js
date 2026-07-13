import { siteConfig } from '../data/site';

export default function sitemap() {
    const routes = ['', '/contact', '/privacy', '/terms', '/classics', '/image-cdn', '/revalidation'];
    return routes.map((route) => ({
        url: `${siteConfig.url}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1 : route === '/contact' ? 0.9 : 0.5
    }));
}
