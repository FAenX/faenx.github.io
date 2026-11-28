import './App.css';
import SeoShell from './components/SeoShell';
import HomeSections from './components/HomeSections';
import SiteNav from './components/SiteNav';
import PageMeta from './seo/PageMeta';
import JsonLd from './seo/JsonLd';

function App() {
  return (
    <>
      <PageMeta
        title="Emmanuel K. Davidson | Platform Engineering Leader"
        description="Platform engineering leader specializing in Kubernetes, GitOps, data platforms, and agent systems. KCNA and AWS Solutions Architect Associate."
        path="/"
        keywords={[
          "Emmanuel Davidson",
          "platform engineering",
          "cloud architect",
          "kubernetes",
          "gitops",
          "agent systems",
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Emmanuel K. Davidson",
          url: "https://faenx.github.io/",
          description:
            "Portfolio of Emmanuel K. Davidson, a platform engineering leader and cloud architect working across platform systems, data platforms, and agent operations.",
        }}
      />
      <SiteNav />
      <HomeSections />
      <SeoShell />
    </>
  );
}

export default App;
